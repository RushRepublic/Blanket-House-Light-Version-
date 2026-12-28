import { listAllPosts, savePost } from "@backend/posts";
import { refreshSite } from "@backend/revalidate";
import { fail, json, requireAdmin } from "@backend/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if ("response" in auth) return auth.response;
  try {
    return json({ posts: await listAllPosts() });
  } catch (err) {
    console.error("[api] list failed:", (err as Error).message);
    return fail("The database could not be reached.", 503);
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin(req, { write: true });
  if ("response" in auth) return auth.response;
  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!raw) return fail("The post could not be read.", 400);
  try {
    const res = await savePost(null, raw);
    if (!res.ok) return json({ error: "Some details need attention.", errors: res.errors }, res.status);
    refreshSite([res.post.slug]);
    return json({ post: res.post }, 201);
  } catch (err) {
    console.error("[api] create failed:", (err as Error).message);
    return json({ error: "The post could not be saved. Nothing was lost on your screen. Please try again.", errors: { form: "The post could not be saved. Please try again." } }, 500);
  }
}
