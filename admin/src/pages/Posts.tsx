import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import type { Post } from "../../../backend/shared";
import { formatDate } from "../../../backend/shared";
import { api } from "../api";
import { useConfirm } from "../confirm";

function statusOf(p: Post): { label: string; tone: "live" | "sched" | "draft" } {
  if (p.status !== "published") return { label: "Draft", tone: "draft" };
  if (p.publishedAt && new Date(p.publishedAt) > new Date()) return { label: "Scheduled", tone: "sched" };
  return { label: "Published", tone: "live" };
}

type Action = "publish" | "draft" | "delete" | "duplicate";

export default function PostsPage() {
  const confirm = useConfirm();
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [params] = useSearchParams();

  const load = () =>
    api<{ posts: Post[] }>("/posts")
      .then((r) => { setPosts(r.posts); setPicked((old) => new Set([...old].filter((id) => r.posts.some((p) => p.id === id)))); })
      .catch((e: Error) => setError(e.message));

  useEffect(() => { void load(); }, []);

  const allIds = useMemo(() => (posts ?? []).map((p) => p.id), [posts]);
  const allPicked = allIds.length > 0 && allIds.every((id) => picked.has(id));
  const toggle = (id: number) => setPicked((old) => { const n = new Set(old); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  async function run(ids: number[], action: Action) {
    if (ids.length === 0 || busy) return;
    const many = ids.length > 1;
    if (action === "delete") {
      const title = posts?.find((p) => p.id === ids[0])?.title;
      const ok = await confirm({
        title: many ? `Delete these ${ids.length} posts?` : `Delete "${title}"?`,
        message: "This cannot be undone.",
        confirmLabel: many ? `Delete ${ids.length} posts` : "Delete post",
        danger: true,
      });
      if (!ok) return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const r = await api<{ done: number; skipped: { id: number; title: string; reason: string }[] }>("/posts/bulk", { method: "POST", body: { ids, action } });
      const verb = action === "delete" ? "deleted" : action === "publish" ? "published" : action === "duplicate" ? "duplicated and saved as draft" : "moved to draft";
      const parts: string[] = [];
      if (r.done > 0) parts.push(`${r.done} post${r.done === 1 ? " was" : "s were"} ${verb}.`);
      if (r.done === 0 && r.skipped.length === 0) parts.push("Nothing needed to change.");
      for (const s of r.skipped) parts.push(`"${s.title}" was not published because ${s.reason}.`);
      setNotice(parts.join(" "));
      setPicked(new Set());
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="adm-pagehead">
        <h1 className="adm-h1">Blog posts</h1>
        <Link to="/posts/new" className="adm-btn adm-btn--primary">New post</Link>
      </div>
      {params.get("deleted") && <p className="adm-alert adm-alert--ok">The post was deleted.</p>}
      {notice && <p className="adm-alert adm-alert--ok" role="status">{notice}</p>}
      {error && <p className="adm-alert adm-alert--bad" role="alert">{error}</p>}
      {!error && posts === null && <p className="adm-loading">Loading posts…</p>}
      {posts && posts.length === 0 && (
        <div className="adm-card adm-empty">
          <p>No posts yet.</p>
          <Link to="/posts/new" className="adm-btn adm-btn--primary">Write the first post</Link>
        </div>
      )}
      {posts && posts.length > 0 && (
        <div className="adm-card adm-tablewrap">
          {picked.size > 0 && (
            <div className="adm-bulkbar" role="toolbar" aria-label="Actions for the selected posts">
              <strong>{picked.size} selected</strong>
              <button type="button" className="adm-btn adm-btn--small" disabled={busy} onClick={() => run([...picked], "publish")}>Publish</button>
              <button type="button" className="adm-btn adm-btn--small" disabled={busy} onClick={() => run([...picked], "draft")}>Make draft</button>
              <button type="button" className="adm-btn adm-btn--small" disabled={busy} onClick={() => run([...picked], "duplicate")}>Duplicate</button>
              <button type="button" className="adm-btn adm-btn--small adm-btn--danger" disabled={busy} onClick={() => run([...picked], "delete")}>Delete</button>
              <button type="button" className="adm-link" onClick={() => setPicked(new Set())}>Clear</button>
            </div>
          )}
          <table className="adm-table">
            <thead>
              <tr><th className="adm-check"><input type="checkbox" aria-label="Select all posts" checked={allPicked} onChange={() => setPicked(allPicked ? new Set() : new Set(allIds))} /></th><th>Title</th><th>Category</th><th>Status</th><th>Date</th><th aria-label="Actions" /></tr>
            </thead>
            <tbody>
              {posts.map((p) => {
                const st = statusOf(p);
                return (
                  <tr key={p.id} className={picked.has(p.id) ? "is-picked" : ""}>
                    <td className="adm-check"><input type="checkbox" aria-label={`Select ${p.title}`} checked={picked.has(p.id)} onChange={() => toggle(p.id)} /></td>
                    <td data-label="Title"><Link to={`/posts/${p.id}`} className="adm-rowlink">{p.title}</Link><span className="adm-sub">/blog/{p.slug}</span></td>
                    <td data-label="Category">{p.category}</td>
                    <td data-label="Status"><span className={`adm-badge adm-badge--${st.tone}`}>{st.label}</span></td>
                    <td data-label="Date">{p.publishedAt ? formatDate(p.publishedAt) : `Edited ${formatDate(p.updatedAt)}`}</td>
                    <td className="adm-rowactions">
                      <Link to={`/posts/${p.id}`}>Edit</Link>
                      {st.tone === "live" && <a href={`/blog/${p.slug}`} target="_blank" rel="noopener noreferrer">View</a>}
                      {st.tone === "draft"
                        ? <button type="button" disabled={busy} onClick={() => run([p.id], "publish")}>Publish</button>
                        : <button type="button" disabled={busy} onClick={() => run([p.id], "draft")}>Make draft</button>}
                      <button type="button" disabled={busy} onClick={() => run([p.id], "duplicate")}>Duplicate</button>
                      <button type="button" className="is-danger" disabled={busy} onClick={() => run([p.id], "delete")}>Delete</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
