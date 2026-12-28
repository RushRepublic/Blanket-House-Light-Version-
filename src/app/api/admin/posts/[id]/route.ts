import { deletePost, getPostById, purgeUnusedMedia, savePost } from "@backend/posts";
import { refreshSite } from "@backend/revalidate";
import { fail, json, requireAdmin } from "@backend/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

async function parseId(ctx: Ctx): Promise<number | null> {
  const { id } = await ctx.params;
  return /^\d+$/.test(id) ? Number(id) : null;
}

export async function GET(req: Request, ctx: Ctx) {
  const auth = await requireAdmin(req);
  if ("response" in auth) return auth.response;
  const id = await parseId(ctx);
  const post = id ? await getPostById(id) : null;
  return post ? json({ post }) : fail("That post was not found.", 404);
}

export async function PUT(req: Request, ctx: Ctx) {
  const auth = await requireAdmin(req, { write: true });
  if ("response" in auth) return auth.response;
  const id = await parseId(ctx);
  if (!id) return fail("That post was not found.", 404);
  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!raw) return fail("The post could not be read.", 400);
  try {
    const res = await savePost(id, raw);
    if (!res.ok) return json({ error: "Some details need attention.", errors: res.errors }, res.status);
    refreshSite([res.previousSlug ?? "", res.post.slug]);
    return json({ post: res.post });
  } catch (err) {
    console.error("[api] update failed:", (err as Error).message);
    return json({ error: "The post could not be saved. Nothing was lost on your screen. Please try again.", errors: { form: "The post could not be saved. Please try again." } }, 500);
  }
}

export async function DELETE(req: Request, ctx: Ctx) {
  const auth = await requireAdmin(req, { write: true });
  if ("response" in auth) return auth.response;
  const id = await parseId(ctx);
  if (!id) return fail("That post was not found.", 404);
  const post = await getPostById(id);
  await deletePost(id);
  try {
    await purgeUnusedMedia();
  } catch (err) {
    console.error("[api] media cleanup failed:", (err as Error).message);
  }
  refreshSite([post?.slug ?? ""]);
  return json({ ok: true });
}
