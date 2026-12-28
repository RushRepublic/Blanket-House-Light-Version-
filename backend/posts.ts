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

  const category = s("category");
  if (!(POST_CATEGORIES as readonly string[]).includes(category)) errors.category = "Please choose a category.";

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

// ---------- One call for "save this form" (used by the admin API) ----------

export type SaveResult =
  | { ok: true; post: Post; previousSlug: string | null }
  | { ok: false; status: number; errors: FieldErrors };

export async function savePost(id: number | null, raw: Record<string, unknown>): Promise<SaveResult> {
  const { value, errors } = validatePost(raw);
  if (!value) return { ok: false, status: 422, errors };

  const before = id ? await getPostById(id) : null;
  if (id && !before) return { ok: false, status: 404, errors: { form: "That post no longer exists. It may have been deleted." } };

  const savedId = id ?? (await createPost(value));
  if (id) await updatePost(id, value);
  const post = (await getPostById(savedId))!;
  return { ok: true, post, previousSlug: before?.slug ?? null };
}
