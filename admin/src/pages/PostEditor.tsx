import { useEffect, useRef, useState } from "react";
import { Link, useBlocker, useLocation, useNavigate, useParams } from "react-router-dom";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { POST_CATEGORIES, slugify, type FieldErrors, type Post, type PostPayload } from "../../../backend/shared";
import { api, ApiError } from "../api";
import { useConfirm } from "../confirm";

const SITE_HOST = window.location.host;
const NEW_CATEGORY = "__new__";

const toLocalInput = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
};

async function uploadPhoto(file: File): Promise<{ id: number; url: string }> {
  const form = new FormData();
  form.append("file", file);
  return api("/media", { method: "POST", form });
}

function Toolbar({ editor, onPhoto, busy }: { editor: Editor; onPhoto: () => void; busy: boolean }) {
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      link: e.isActive("link"),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });
  const btn = (label: string, active: boolean, run: () => void, title: string, disabled = false) => (
    <button type="button" className={`adm-tb${active ? " is-on" : ""}`} onClick={run} title={title} aria-label={title} aria-pressed={active} disabled={disabled}>
      {label}
    </button>
  );
  const setLink = () => {
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Where should this link go? (leave empty to remove it)", prev ?? "https://");
    if (url === null) return;
    if (url.trim() === "" || url.trim() === "https://") editor.chain().focus().extendMarkRange("link").unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };
  return (
    <div className="adm-toolbar" role="toolbar" aria-label="Formatting">
      {btn("Heading", s.h2, () => editor.chain().focus().toggleHeading({ level: 2 }).run(), "Large heading")}
      {btn("Subheading", s.h3, () => editor.chain().focus().toggleHeading({ level: 3 }).run(), "Smaller heading")}
      <span className="adm-tb-sep" />
      {btn("B", s.bold, () => editor.chain().focus().toggleBold().run(), "Bold")}
      {btn("I", s.italic, () => editor.chain().focus().toggleItalic().run(), "Italic")}
      {btn("Link", s.link, setLink, "Add or edit a link")}
      <span className="adm-tb-sep" />
      {btn("• List", s.bullet, () => editor.chain().focus().toggleBulletList().run(), "Bulleted list")}
      {btn("1. List", s.ordered, () => editor.chain().focus().toggleOrderedList().run(), "Numbered list")}
      {btn("Quote", s.quote, () => editor.chain().focus().toggleBlockquote().run(), "Quote")}
      <span className="adm-tb-sep" />
      {btn(busy ? "Uploading…" : "Photo", false, onPhoto, "Insert a photo", busy)}
      <span className="adm-tb-sep" />
      {btn("Undo", false, () => editor.chain().focus().undo().run(), "Undo", !s.canUndo)}
      {btn("Redo", false, () => editor.chain().focus().redo().run(), "Redo", !s.canRedo)}
    </div>
  );
}

// ---------- The page: loads the post (or starts a blank one), then hands it to the form ----------

export default function PostEditorPage() {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setPost(null);
    setError("");
    if (!id) return;
    api<{ post: Post }>(`/posts/${id}`)
      .then((r) => setPost(r.post))
      .catch((e: ApiError) => setError(e.status === 404 ? "That post was not found. It may have been deleted." : e.message));
  }, [id]);

  if (error) {
    return (
      <>
        <p className="adm-alert adm-alert--bad" role="alert">{error}</p>
        <Link to="/posts" className="adm-btn">Back to posts</Link>
      </>
    );
  }
  if (id && !post) return <p className="adm-loading">Loading post…</p>;
  return <PostForm key={post?.id ?? "new"} initial={post} />;
}

function PostForm({ initial }: { initial: Post | null }) {
  const confirm = useConfirm();
  const nav = useNavigate();
  const location = useLocation();
  const [saved, setSaved] = useState<Post | null>(initial); // the version currently stored on the server
  const [banner, setBanner] = useState<string>((location.state as { saved?: string } | null)?.saved ?? "");

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial?.slug));
  const [category, setCategory] = useState(initial?.category ?? "");
  const [categories, setCategories] = useState<string[]>([...POST_CATEGORIES]);
  const [addingCategory, setAddingCategory] = useState(false);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [manageOpen, setManageOpen] = useState(false);
  const [catBusy, setCatBusy] = useState(false);
  const [catError, setCatError] = useState("");
  const addCategory = async () => {
    if (!category.trim() || catBusy) return;
    setCatBusy(true);
    setCatError("");
    try {
      const r = await api<{ name: string; categories: string[]; counts: Record<string, number> }>("/categories", { method: "POST", body: { name: category } });
      setCategories(r.categories);
      setCounts(r.counts);
      setCategory(r.name);
      setAddingCategory(false);
      dirty.current = true;
    } catch (e) {
      setCatError((e as Error).message);
    } finally {
      setCatBusy(false);
    }
  };
  const removeCategory = async (name: string) => {
    if (catBusy) return;
    if (!(await confirm({ title: `Delete the category "${name}"?`, message: "This cannot be undone. Posts are not affected.", confirmLabel: "Delete category", danger: true }))) return;
    setCatBusy(true);
    setCatError("");
    try {
      const r = await api<{ categories: string[]; counts: Record<string, number> }>("/categories", { method: "DELETE", body: { name } });
      setCategories(r.categories);
      setCounts(r.counts);
      if (category === name) setCategory("");
    } catch (e) {
      setCatError((e as Error).message);
    } finally {
      setCatBusy(false);
    }
  };
  useEffect(() => {
    api<{ categories: string[]; counts: Record<string, number> }>("/categories").then((r) => { setCategories(r.categories); setCounts(r.counts); }).catch(() => {});
  }, []);
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [coverId, setCoverId] = useState<number | null>(initial?.coverId ?? null);
  const [coverAlt, setCoverAlt] = useState(initial?.coverAlt ?? "");
  const [seoTitle, setSeoTitle] = useState(initial?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(initial?.seoDescription ?? "");
  const [when, setWhen] = useState(toLocalInput(initial?.publishedAt ?? null));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [uploadError, setUploadError] = useState("");
  const [coverBusy, setCoverBusy] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [saving, setSaving] = useState(false);

  // Unsaved changes: warn on closing the tab and on leaving this page.
  const dirty = useRef(false);
  const touch = () => {
    dirty.current = true;
    setBanner("");
  };
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty.current) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);
  const blocker = useBlocker(({ currentLocation, nextLocation }) => dirty.current && currentLocation.pathname !== nextLocation.pathname);
  useEffect(() => {
    if (blocker.state !== "blocked") return;
    void confirm({ title: "Leave without saving?", message: "You have changes that are not saved. If you leave now they will be lost.", confirmLabel: "Leave page", cancelLabel: "Keep editing", danger: true }).then((ok) => (ok ? blocker.proceed() : blocker.reset()));
  }, [blocker, confirm]);

  const photoInput = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, autolink: true },
        // Only formatting the website can show is offered.
        underline: false,
        strike: false,
        code: false,
        codeBlock: false,
        horizontalRule: false,
      }),
      Image.configure({ inline: false }),
      Placeholder.configure({ placeholder: "Write the story here…" }),
    ],
    content: initial?.body ?? "",
    editorProps: { attributes: { class: "adm-prose", "aria-label": "Story text" } },
    onUpdate: ({ editor: e }) => {
      setBody(e.getHTML());
      touch();
    },
  });

  const onTitle = (v: string) => {
    setTitle(v);
    if (!slugTouched) setSlug(slugify(v));
    touch();
  };

  const onCover = async (file: File | undefined) => {
    if (!file) return;
    setUploadError("");
    setCoverBusy(true);
    try {
      const up = await uploadPhoto(file);
      setCoverId(up.id);
      touch();
    } catch (e) {
      setUploadError((e as Error).message);
    } finally {
      setCoverBusy(false);
    }
  };

  const onBodyPhoto = async (file: File | undefined) => {
    if (!file || !editor) return;
    setUploadError("");
    setPhotoBusy(true);
    try {
      const up = await uploadPhoto(file);
      const alt = window.prompt("Describe this photo in a few words (for readers who cannot see it):", "") ?? "";
      editor.chain().focus().setImage({ src: up.url, alt }).run();
    } catch (e) {
      setUploadError((e as Error).message);
    } finally {
      setPhotoBusy(false);
    }
  };

  const save = async (status: "draft" | "published") => {
    const payload: PostPayload = {
      title,
      slug,
      category,
      excerpt,
      body,
      coverId,
      coverAlt,
      status,
      publishedAt: when ? new Date(when).toISOString() : null,
      seoTitle,
      seoDescription,
    };
    setSaving(true);
    setErrors({});
    try {
      const r = saved
        ? await api<{ post: Post }>(`/posts/${saved.id}`, { method: "PUT", body: payload })
        : await api<{ post: Post }>("/posts", { method: "POST", body: payload });
      dirty.current = false;
      const message = status === "published" ? "Saved. The post is published." : "Saved as a draft. It is not on the website.";
      if (!saved) {
        nav(`/posts/${r.post.id}`, { replace: true, state: { saved: message } });
      } else {
        setSaved(r.post);
        setCategory(r.post.category);
        setAddingCategory(false);
        setCategories((old) => (old.some((c) => c === r.post.category) ? old : [...old, r.post.category]));
        setSlug(r.post.slug);
        setWhen(toLocalInput(r.post.publishedAt));
        setBanner(message);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (e) {
      const err = e as ApiError;
      setErrors(err.errors && Object.keys(err.errors).length ? err.errors : { form: err.message });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!saved || !(await confirm({ title: `Delete "${saved.title}"?`, message: "The post and its address will be removed. This cannot be undone.", confirmLabel: "Delete post", danger: true }))) return;
    try {
      await api(`/posts/${saved.id}`, { method: "DELETE", body: {} });
      dirty.current = false;
      nav("/posts?deleted=1");
    } catch (e) {
      setErrors({ form: (e as Error).message });
    }
  };

  const isLive = saved?.status === "published";
  const isScheduled = Boolean(isLive && saved?.publishedAt && new Date(saved.publishedAt) > new Date());
  const isOnSite = Boolean(isLive && !isScheduled);
  const fe = (k: keyof FieldErrors) => (errors[k] ? <p className="adm-err" role="alert">{errors[k]}</p> : null);
  const hasFieldErrors = Object.keys(errors).some((k) => k !== "form");

  return (
    <>
      <div className="adm-pagehead">
        <div>
          <p className="adm-crumb"><Link to="/posts">Posts</Link> / {saved ? "Edit" : "New"}</p>
          <h1 className="adm-h1">{saved ? saved.title : "New post"}</h1>
        </div>
        {saved && (
          <div className="adm-pagehead__side">
            {isOnSite && <a href={`/blog/${saved.slug}`} target="_blank" rel="noopener noreferrer" className="adm-btn">View on site</a>}
            <button type="button" className="adm-btn adm-btn--danger" onClick={remove}>Delete post</button>
          </div>
        )}
      </div>

      {banner && <p className="adm-alert adm-alert--ok" role="status">{banner}</p>}
      {errors.form && <p className="adm-alert adm-alert--bad" role="alert">{errors.form}</p>}
      {hasFieldErrors && <p className="adm-alert adm-alert--bad" role="alert">Some details need attention. They are marked below. Your post has not been saved yet.</p>}

      <form className="adm-form" onSubmit={(e) => { e.preventDefault(); save(saved?.status ?? "draft"); }} onChange={touch} noValidate>
        <div className="adm-grid">
          <div className="adm-main">
            <section className="adm-card">
              <label className="adm-label" htmlFor="title">Title</label>
              <input id="title" className="adm-input adm-input--lg" value={title} onChange={(e) => onTitle(e.target.value)} maxLength={200} placeholder="A short, clear headline" autoComplete="off" />
              {fe("title")}

              <label className="adm-label" htmlFor="excerpt">Short summary <span className="adm-count">{excerpt.length}/240</span></label>
              <textarea id="excerpt" className="adm-input" rows={3} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} maxLength={240} placeholder="One or two sentences shown on the blog list and the home page." />
              {fe("excerpt")}
            </section>

            <section className="adm-card">
              <p className="adm-label">Story</p>
              <div className="adm-editor">
                {editor && <Toolbar editor={editor} onPhoto={() => photoInput.current?.click()} busy={photoBusy} />}
                <EditorContent editor={editor} />
              </div>
              <input
                ref={photoInput}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                hidden
                onChange={(e) => {
                  onBodyPhoto(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
              {uploadError && <p className="adm-err" role="alert">{uploadError}</p>}
              {fe("body")}
            </section>

            <section className="adm-card">
              <h2 className="adm-h2">Search engines (SEO)</h2>
              <p className="adm-hint">The page address and what Google shows for this post. Leave the meta title and description blank to use the title and summary.</p>

              <label className="adm-label" htmlFor="slug">Page address</label>
              <div className="adm-slug">
                <span>{SITE_HOST}/blog/</span>
                <input
                  id="slug"
                  className="adm-input"
                  value={slug}
                  onChange={(e) => {
                    setSlug(slugify(e.target.value));
                    setSlugTouched(true);
                  }}
                  maxLength={160}
                  autoComplete="off"
                />
              </div>
              <p className="adm-hint">Made from the title. Use short lowercase words. Changing it after publishing breaks old links to this post.</p>
              {fe("slug")}

              <label className="adm-label" htmlFor="seoTitle">Meta title <span className="adm-count">{seoTitle.length}/60</span></label>
              <input id="seoTitle" className="adm-input" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} maxLength={200} placeholder={title || "Same as the title"} />
              {fe("seoTitle")}

              <label className="adm-label" htmlFor="seoDescription">Meta description <span className="adm-count">{seoDescription.length}/160</span></label>
              <textarea id="seoDescription" className="adm-input" rows={3} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} maxLength={320} placeholder={excerpt || "Same as the short summary"} />
              {fe("seoDescription")}

              <div className="adm-serp" aria-label="Preview of the Google result">
                <span className="adm-serp__url">{SITE_HOST} › blog › {slug || "your-post"}</span>
                <span className="adm-serp__title">{(seoTitle || title || "Your post title").slice(0, 70)}</span>
                <span className="adm-serp__desc">{(seoDescription || excerpt || "The summary of your post appears here.").slice(0, 170)}</span>
              </div>
            </section>
          </div>

          <aside className="adm-side">
            <section className="adm-card">
              <h2 className="adm-h2">Publish</h2>
              <p className="adm-status">
                Status: <strong>{isScheduled ? "Scheduled" : isLive ? "Published" : saved ? "Draft" : "New"}</strong>
              </p>
              <label className="adm-label" htmlFor="when">Publish date and time</label>
              <input id="when" type="datetime-local" className="adm-input" value={when} onChange={(e) => setWhen(e.target.value)} />
              <p className="adm-hint">Leave empty to publish right now. A future date holds the post back until then.</p>
              {fe("publishedAt")}
              <div className="adm-actions">
                {isLive ? (
                  <>
                    <button type="button" data-status="published" onClick={() => save("published")} className="adm-btn adm-btn--primary" disabled={saving}>{saving ? "Saving…" : "Update post"}</button>
                    <button type="button" data-status="draft" onClick={() => save("draft")} className="adm-btn" disabled={saving}>Move back to draft</button>
                  </>
                ) : (
                  <>
                    <button type="button" data-status="published" onClick={() => save("published")} className="adm-btn adm-btn--primary" disabled={saving}>{saving ? "Saving…" : "Publish"}</button>
                    <button type="button" data-status="draft" onClick={() => save("draft")} className="adm-btn" disabled={saving}>Save draft</button>
                  </>
                )}
              </div>
            </section>

            <section className="adm-card">
              <h2 className="adm-h2">Category</h2>
              <select
                className="adm-input"
                value={addingCategory ? NEW_CATEGORY : category}
                onChange={(e) => {
                  if (e.target.value === NEW_CATEGORY) {
                    setAddingCategory(true);
                    setCategory("");
                  } else {
                    setAddingCategory(false);
                    setCategory(e.target.value);
                  }
                }}
                aria-label="Category"
              >
                <option value="">Choose…</option>
                {(category && !addingCategory && !categories.includes(category) ? [...categories, category] : categories).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
                <option value={NEW_CATEGORY} className="adm-newopt">+ Add a new category…</option>
              </select>
              {addingCategory && (
                <>
                  <label className="adm-label" htmlFor="newCategory">New category name</label>
                  <input
                    id="newCategory"
                    className="adm-input"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); void addCategory(); } }}
                    maxLength={40}
                    placeholder="e.g. Festivals"
                    autoComplete="off"
                    autoFocus
                  />
                  {catError && <p className="adm-err" role="alert">{catError}</p>}
                  <div className="adm-catactions">
                    <button type="button" className="adm-btn adm-btn--small adm-btn--primary" disabled={catBusy || !category.trim()} onClick={() => void addCategory()}>Add category</button>
                    <button type="button" className="adm-link" onClick={() => { setAddingCategory(false); setCategory(""); setCatError(""); }}>Cancel</button>
                  </div>
                  <p className="adm-hint">It is added to the list straight away and stays there for every post.</p>
                </>
              )}
              {fe("category")}
              {!addingCategory && (
                <button type="button" className="adm-link adm-managelink" onClick={() => { setManageOpen((v) => !v); setCatError(""); }}>
                  {manageOpen ? "Hide category list" : "Delete a category…"}
                </button>
              )}
              {manageOpen && !addingCategory && (
                <ul className="adm-catlist">
                  {categories.map((c) => {
                    const n = counts[c] ?? 0;
                    return (
                      <li key={c}>
                        <span>{c}<small>{n > 0 ? ` · ${n} post${n === 1 ? "" : "s"}` : ""}</small></span>
                        {n > 0
                          ? <span className="adm-catlist__used" title="Move its posts to another category first">In use</span>
                          : <button type="button" className="adm-link adm-link--danger" disabled={catBusy} onClick={() => void removeCategory(c)}>Delete</button>}
                      </li>
                    );
                  })}
                </ul>
              )}
              {manageOpen && catError && !addingCategory && <p className="adm-err" role="alert">{catError}</p>}
            </section>

            <section className="adm-card">
              <h2 className="adm-h2">Cover photo</h2>
              {coverId ? (
                <img className="adm-cover" src={`/media/${coverId}-s`} alt={coverAlt || "Cover preview"} />
              ) : (
                <p className="adm-hint">No photo yet. A wide landscape photo works best.</p>
              )}
              <label className="adm-btn adm-btn--file">
                {coverBusy ? "Uploading…" : coverId ? "Replace photo" : "Choose photo"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  hidden
                  disabled={coverBusy}
                  onChange={(e) => {
                    onCover(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
              </label>
              {coverId && (
                <button type="button" className="adm-link" onClick={() => { setCoverId(null); touch(); }}>Remove photo</button>
              )}
              {fe("coverId")}
              <label className="adm-label" htmlFor="coverAlt">Describe the photo</label>
              <input id="coverAlt" className="adm-input" value={coverAlt} onChange={(e) => setCoverAlt(e.target.value)} maxLength={255} placeholder="e.g. Tea hills at sunrise in Munnar" />
              {fe("coverAlt")}
            </section>
          </aside>
        </div>
      </form>
    </>
  );
}
