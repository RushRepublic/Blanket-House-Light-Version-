import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import type { Post } from "../../../backend/shared";
import { formatDate } from "../../../backend/shared";
import { api } from "../api";

function statusOf(p: Post): { label: string; tone: "live" | "sched" | "draft" } {
  if (p.status !== "published") return { label: "Draft", tone: "draft" };
  if (p.publishedAt && new Date(p.publishedAt) > new Date()) return { label: "Scheduled", tone: "sched" };
  return { label: "Published", tone: "live" };
}

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [error, setError] = useState("");
  const [params] = useSearchParams();

  useEffect(() => {
    api<{ posts: Post[] }>("/posts")
      .then((r) => setPosts(r.posts))
      .catch((e: Error) => setError(e.message));
  }, []);

  return (
    <>
      <div className="adm-pagehead">
        <h1 className="adm-h1">Blog posts</h1>
        <Link to="/posts/new" className="adm-btn adm-btn--primary">New post</Link>
      </div>
      {params.get("deleted") && <p className="adm-alert adm-alert--ok">The post was deleted.</p>}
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
          <table className="adm-table">
            <thead>
              <tr><th>Title</th><th>Category</th><th>Status</th><th>Date</th><th aria-label="Actions" /></tr>
            </thead>
            <tbody>
              {posts.map((p) => {
                const st = statusOf(p);
                return (
                  <tr key={p.id}>
                    <td data-label="Title"><Link to={`/posts/${p.id}`} className="adm-rowlink">{p.title}</Link><span className="adm-sub">/blog/{p.slug}</span></td>
                    <td data-label="Category">{p.category}</td>
                    <td data-label="Status"><span className={`adm-badge adm-badge--${st.tone}`}>{st.label}</span></td>
                    <td data-label="Date">{p.publishedAt ? formatDate(p.publishedAt) : `Edited ${formatDate(p.updatedAt)}`}</td>
                    <td className="adm-rowactions">
                      <Link to={`/posts/${p.id}`}>Edit</Link>
                      {st.tone === "live" && <a href={`/blog/${p.slug}`} target="_blank" rel="noopener noreferrer">View</a>}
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
