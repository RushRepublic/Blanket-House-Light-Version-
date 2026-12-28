import sanitizeHtml from "sanitize-html";
import { execute, query } from "./db";
import { removeMedia } from "./storage";
import { POST_CATEGORIES, slugify, mediaUrl, type FieldErrors, type Post, type PostStatus } from "./shared";

export type { Post, PostStatus, FieldErrors };

// ---------- Types ----------

type PostRow = {
  id: number;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  body: string;
  cover_id: number | null;
  cover_alt: string;
  status: PostStatus;
  published_at: Date | null;
  seo_title: string;
  seo_description: string;
  created_at: Date;
  updated_at: Date;
};

const toPost = (r: PostRow): Post => ({
  id: r.id,
  title: r.title,
  slug: r.slug,
  category: r.category,
  excerpt: r.excerpt,
  body: r.body,
  coverId: r.cover_id,
  coverAlt: r.cover_alt,
  coverUrl: r.cover_id ? mediaUrl(r.cover_id) : "",
  coverThumbUrl: r.cover_id ? mediaUrl(r.cover_id, true) : "",
  status: r.status,
  publishedAt: r.published_at ? new Date(r.published_at).toISOString() : null,
  seoTitle: r.seo_title,
  seoDescription: r.seo_description,
  createdAt: new Date(r.created_at).toISOString(),
  updatedAt: new Date(r.updated_at).toISOString(),
});

// ---------- Public reads (only published posts whose date has arrived) ----------

const LIVE = `status = 'published' AND published_at IS NOT NULL AND published_at <= UTC_TIMESTAMP()`;

// A database problem must never take the whole site down: public pages fall back to "no posts".
async function safe<T>(run: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await run();
  } catch (err) {
    console.error("[blog] database read failed:", (err as Error).message);
    return fallback;
  }
}

export const getPublishedPosts = (limit?: number) =>
  safe(async () => {
    const rows = await query<PostRow>(
      `SELECT * FROM posts WHERE ${LIVE} ORDER BY published_at DESC, id DESC${limit ? " LIMIT ?" : ""}`,
      limit ? [limit] : [],
    );
    return rows.map(toPost);
  }, [] as Post[]);

export const getPublishedPost = (slug: string) =>
  safe(async () => {
    const rows = await query<PostRow>(`SELECT * FROM posts WHERE ${LIVE} AND slug = ? LIMIT 1`, [slug]);
    return rows[0] ? toPost(rows[0]) : null;
  }, null as Post | null);

// ---------- Admin reads / writes ----------

export async function listAllPosts(): Promise<Post[]> {
  const rows = await query<PostRow>(`SELECT * FROM posts ORDER BY COALESCE(published_at, created_at) DESC, id DESC`);
  return rows.map(toPost);
}

function checkCategory(category: string): string {
  if (!category) return "Please choose a category.";
  if (category.length > 40) return "Keep the category name under 40 characters.";
  if (/[<>]/.test(category)) return "Please use letters and numbers only in the category name.";
  return "";
}

const isBuiltIn = (name: string) => POST_CATEGORIES.some((c) => c.toLowerCase() === name.toLowerCase());

/** Built-in categories first (unless deleted), then the ones staff added, then any that posts still use. */
export async function listCategories(): Promise<string[]> {
  const added = await query<{ name: string }>(`SELECT name FROM categories ORDER BY name`);
  const used = await query<{ category: string }>(`SELECT DISTINCT category FROM posts WHERE category <> '' ORDER BY category`);
  const hidden = (await query<{ name: string }>(`SELECT name FROM hidden_categories`)).map((r) => r.name.toLowerCase());
  const all: string[] = POST_CATEGORIES.filter((c) => !hidden.includes(c.toLowerCase()));
  for (const n of [...added.map((r) => r.name), ...used.map((r) => r.category)]) {
    if (!all.some((h) => h.toLowerCase() === n.toLowerCase())) all.push(n);
  }
  return all;
}

/** Saves a new category so it is offered in the editor from now on. Reuses an existing spelling if there is one. */
export async function addCategory(raw: string): Promise<{ ok: true; name: string } | { ok: false; error: string }> {
  const typed = raw.trim().replace(/\s+/g, " ");
  const problem = checkCategory(typed);
  if (problem) return { ok: false, error: problem };
  const known = (await listCategories()).find((c) => c.toLowerCase() === typed.toLowerCase());
  if (known) return { ok: true, name: known };
  const builtIn = POST_CATEGORIES.find((c) => c.toLowerCase() === typed.toLowerCase());
  if (builtIn) {
    // Adding a built-in one that was deleted brings it back.
    await execute(`DELETE FROM hidden_categories WHERE name = ?`, [builtIn]);
    return { ok: true, name: builtIn };
  }
  await execute(`INSERT IGNORE INTO categories (name) VALUES (?)`, [typed]);
  return { ok: true, name: typed };
}

/** How many posts use each category (drafts included). */
export async function categoryCounts(): Promise<Record<string, number>> {
  const rows = await query<{ category: string; n: number }>(`SELECT category, COUNT(*) AS n FROM posts GROUP BY category`);
  const out: Record<string, number> = {};
  for (const r of rows) out[r.category] = Number(r.n);
  return out;
}

/** Deletes a category. Refused while any post still uses it, so no post is ever left without one. */
export async function deleteCategory(raw: string): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  const typed = raw.trim().replace(/\s+/g, " ");
  const name = (await listCategories()).find((c) => c.toLowerCase() === typed.toLowerCase());
  if (!name) return { ok: false, status: 404, error: "That category no longer exists." };
  const rows = await query<{ n: number }>(`SELECT COUNT(*) AS n FROM posts WHERE category = ?`, [name]);
  const n = Number(rows[0]?.n ?? 0);
  if (n > 0) return { ok: false, status: 409, error: `"${name}" is used by ${n} post${n === 1 ? "" : "s"}. Move ${n === 1 ? "it" : "them"} to another category first.` };
  await execute(`DELETE FROM categories WHERE name = ?`, [name]);
  if (isBuiltIn(name)) await execute(`INSERT IGNORE INTO hidden_categories (name) VALUES (?)`, [name]);
  return { ok: true };
}

export async function getPostById(id: number): Promise<Post | null> {
  const rows = await query<PostRow>(`SELECT * FROM posts WHERE id = ? LIMIT 1`, [id]);
  return rows[0] ? toPost(rows[0]) : null;
}

export type PostInput = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  body: string;
  coverId: number | null;
  coverAlt: string;
  status: PostStatus;
  publishedAt: Date | null;
  seoTitle: string;
  seoDescription: string;
};

// Everything the admin form can send is checked here again on the server: the browser is never trusted.
export function validatePost(raw: Record<string, unknown>): { value?: PostInput; errors: FieldErrors } {
  const s = (k: string) => String(raw[k] ?? "").trim();
  const errors: FieldErrors = {};

  const title = s("title");
  if (!title) errors.title = "Please enter a title.";
  else if (title.length > 200) errors.title = "Keep the title under 200 characters.";

  const slug = slugify(s("slug") || title);
  if (!slug) errors.slug = "The page address could not be made. Please type one.";
  else if (slug.length > 160) errors.slug = "Keep the address under 160 characters.";

  // Any category is allowed (the editor can add new ones); keep it short, plain and tidy.
  const category = s("category").replace(/\s+/g, " ");
  const categoryProblem = checkCategory(category);
  if (categoryProblem) errors.category = categoryProblem;

  const excerpt = s("excerpt");
  if (!excerpt) errors.excerpt = "Please write a short summary.";
  else if (excerpt.length > 240) errors.excerpt = "Keep the summary under 240 characters.";

  const body = cleanBody(String(raw.body ?? ""));
  const status: PostStatus = s("status") === "published" ? "published" : "draft";
  if (status === "published" && !body.replace(/<[^>]*>/g, "").trim()) errors.body = "A published post needs some text in the story.";

  const coverIdRaw = s("coverId");
  const coverId = /^\d+$/.test(coverIdRaw) ? Number(coverIdRaw) : null;
  const coverAlt = s("coverAlt");
  if (coverId && !coverAlt) errors.coverAlt = "Please describe the cover photo in a few words.";
  if (status === "published" && !coverId) errors.coverId = "Please add a cover photo before publishing.";
  if (coverAlt.length > 255) errors.coverAlt = "Keep the photo description under 255 characters.";

  const seoTitle = s("seoTitle");
  const seoDescription = s("seoDescription");
  if (seoTitle.length > 200) errors.seoTitle = "Keep the meta title under 200 characters.";
  if (seoDescription.length > 320) errors.seoDescription = "Keep the meta description under 320 characters.";

  let publishedAt: Date | null = null;
  const when = s("publishedAt");
  if (when) {
    const d = new Date(when);
    if (Number.isNaN(d.getTime())) errors.publishedAt = "That publish date is not valid.";
    else publishedAt = d;
  }
  if (status === "published" && !publishedAt) publishedAt = new Date();
  // MySQL rounds fractions of a second UP, which would make a post published "now" look a moment in the future.
  if (publishedAt) publishedAt = new Date(Math.floor(publishedAt.getTime() / 1000) * 1000);

  if (Object.keys(errors).length) return { errors };
  return { errors, value: { title, slug, category, excerpt, body, coverId, coverAlt, status, publishedAt, seoTitle, seoDescription } };
}

// Only these tags and attributes survive; anything else typed or pasted in is stripped out.
export function cleanBody(html: string): string {
  const clean = sanitizeHtml(html, {
    allowedTags: ["p", "br", "h2", "h3", "blockquote", "ul", "ol", "li", "strong", "em", "a", "img", "hr"],
    allowedAttributes: { a: ["href", "target", "rel"], img: ["src", "alt", "width", "height", "loading"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: [] },
    allowProtocolRelative: false,
    transformTags: {
      a: (tag, attribs) => {
        const external = /^https?:\/\//i.test(attribs.href || "");
        return { tagName: "a", attribs: { href: attribs.href || "#", ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}) } };
      },
      img: (tag, attribs) => ({ tagName: "img", attribs: { src: attribs.src || "", alt: attribs.alt || "", loading: "lazy" } }),
    },
    // Images in a story may only come from this site's own uploaded media.
    exclusiveFilter: (frame) => frame.tag === "img" && !/^\/media\/\d+(-s)?$/.test(frame.attribs.src || ""),
  });
  // The editor leaves an empty paragraph for every blank line; the site's own spacing makes them unnecessary.
  return clean.replace(/<p>(?:\s|<br\s*\/?>)*<\/p>/g, "").trim();
}

async function uniqueSlug(base: string, ignoreId?: number): Promise<string> {
  let slug = base;
  for (let n = 2; n < 200; n++) {
    const rows = await query<{ id: number }>(`SELECT id FROM posts WHERE slug = ? ${ignoreId ? "AND id <> ?" : ""} LIMIT 1`, ignoreId ? [slug, ignoreId] : [slug]);
    if (!rows.length) return slug;
    slug = `${base.slice(0, 150)}-${n}`;
  }
  return `${base.slice(0, 140)}-${Date.now()}`;
}

export async function createPost(input: PostInput): Promise<number> {
  const slug = await uniqueSlug(input.slug);
  const res = await execute(
    `INSERT INTO posts (title, slug, category, excerpt, body, cover_id, cover_alt, status, published_at, seo_title, seo_description)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [input.title, slug, input.category, input.excerpt, input.body, input.coverId, input.coverAlt, input.status, input.publishedAt, input.seoTitle, input.seoDescription],
  );
  return res.insertId;
}

export async function updatePost(id: number, input: PostInput): Promise<void> {
  const slug = await uniqueSlug(input.slug, id);
  await execute(
    `UPDATE posts SET title=?, slug=?, category=?, excerpt=?, body=?, cover_id=?, cover_alt=?, status=?, published_at=?, seo_title=?, seo_description=? WHERE id=?`,
    [input.title, slug, input.category, input.excerpt, input.body, input.coverId, input.coverAlt, input.status, input.publishedAt, input.seoTitle, input.seoDescription, id],
  );
}

export async function deletePost(id: number): Promise<void> {
  await execute(`DELETE FROM posts WHERE id = ?`, [id]);
}

// Photos no post uses any more (cover or inside the story) are removed so the database does not fill with orphans.
export async function purgeUnusedMedia(): Promise<void> {
  const posts = await query<{ cover_id: number | null; body: string }>(`SELECT cover_id, body FROM posts`);
  const used = new Set<number>();
  for (const p of posts) {
    if (p.cover_id) used.add(p.cover_id);
    for (const m of p.body.matchAll(/\/media\/(\d+)/g)) used.add(Number(m[1]));
  }
  // Keep anything uploaded in the last day, so a photo added to a post that is still being written survives.
  const media = await query<{ id: number }>(`SELECT id FROM media WHERE created_at < (NOW() - INTERVAL 1 DAY)`);
  const stale = media.map((m) => m.id).filter((id) => !used.has(id));
  await removeMedia(stale);
}

// ---------- Quick actions on the list: publish / make draft / delete many posts at once ----------

export type BulkAction = "publish" | "draft" | "delete" | "duplicate";
export type BulkSkip = { id: number; title: string; reason: string };

export async function bulkPosts(ids: number[], action: BulkAction): Promise<{ done: number; skipped: BulkSkip[]; slugs: string[] }> {
  const marks = ids.map(() => "?").join(",");
  const posts = await query<PostRow>(`SELECT * FROM posts WHERE id IN (${marks})`, ids);
  const slugs = posts.map((p) => p.slug);
  const skipped: BulkSkip[] = [];
  let targets = posts;

  if (action === "publish") {
    // Same rules as the editor: a published post needs a cover photo and some text.
    targets = posts.filter((p) => {
      if (p.status === "published") return false;
      if (!p.cover_id) skipped.push({ id: p.id, title: p.title, reason: "it has no cover photo" });
      else if (!p.body.replace(/<[^>]*>/g, "").trim()) skipped.push({ id: p.id, title: p.title, reason: "it has no text yet" });
      else return true;
      return false;
    });
  } else if (action === "draft") {
    targets = posts.filter((p) => p.status !== "draft");
  }

  if (action === "duplicate") {
    // A copy is always saved as a draft with no publish date, so it never goes live by accident.
    let done = 0;
    for (const p of posts) {
      const slug = await uniqueSlug(`${p.slug.slice(0, 140)}-copy`);
      await execute(
        `INSERT INTO posts (title, slug, category, excerpt, body, cover_id, cover_alt, status, published_at, seo_title, seo_description)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'draft', NULL, ?, ?)`,
        [`${p.title.slice(0, 190)} (copy)`, slug, p.category, p.excerpt, p.body, p.cover_id, p.cover_alt, p.seo_title, p.seo_description],
      );
      done++;
    }
    return { done, skipped, slugs };
  }

  const tmarks = targets.map(() => "?").join(",");
  const tids = targets.map((p) => p.id);
  if (tids.length > 0) {
    if (action === "delete") {
      await execute(`DELETE FROM posts WHERE id IN (${tmarks})`, tids);
      try {
        await purgeUnusedMedia();
      } catch (err) {
        console.error("[posts] media cleanup failed:", (err as Error).message);
      }
    } else if (action === "draft") {
      await execute(`UPDATE posts SET status = 'draft' WHERE id IN (${tmarks})`, tids);
    } else {
      // Publish now, unless the post already has a date that has passed (then keep it).
      await execute(
        `UPDATE posts SET status = 'published', published_at = IF(published_at IS NULL OR published_at > UTC_TIMESTAMP(), UTC_TIMESTAMP(), published_at) WHERE id IN (${tmarks})`,
        tids,
      );
    }
  }
  return { done: tids.length, skipped, slugs };
}

// ---------- One call for "save this form" (used by the admin API) ----------

export type SaveResult =
  | { ok: true; post: Post; previousSlug: string | null }
  | { ok: false; status: number; errors: FieldErrors };

export async function savePost(id: number | null, raw: Record<string, unknown>): Promise<SaveResult> {
  // "nature" and "Nature" are the same category: reuse the spelling that already exists.
  const typed = String(raw.category ?? "").trim().replace(/\s+/g, " ");
  if (typed) {
    const known = (await listCategories()).find((c) => c.toLowerCase() === typed.toLowerCase());
    if (known) raw = { ...raw, category: known };
  }
  const { value, errors } = validatePost(raw);
  if (!value) return { ok: false, status: 422, errors };

  const before = id ? await getPostById(id) : null;
  if (id && !before) return { ok: false, status: 404, errors: { form: "That post no longer exists. It may have been deleted." } };

  const savedId = id ?? (await createPost(value));
  if (id) await updatePost(id, value);
  const post = (await getPostById(savedId))!;
  await addCategory(post.category).catch(() => {}); // remembered even if every post using it is later deleted
  return { ok: true, post, previousSlug: before?.slug ?? null };
}
