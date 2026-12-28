import { bulkPosts, type BulkAction } from "@backend/posts";
import { refreshSite } from "@backend/revalidate";
import { fail, json, requireAdmin } from "@backend/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ACTIONS: BulkAction[] = ["publish", "draft", "delete", "duplicate"];

// Quick actions on the Blog posts list: publish, make draft or delete one or many posts at once.
export async function POST(req: Request) {
  const auth = await requireAdmin(req, { write: true });
  if ("response" in auth) return auth.response;
  const raw = (await req.json().catch(() => null)) as { ids?: unknown; action?: unknown } | null;
  const action = ACTIONS.find((a) => a === raw?.action);
  const ids = Array.isArray(raw?.ids) ? [...new Set(raw.ids.map(Number).filter((n) => Number.isInteger(n) && n > 0))] : [];
  if (!action || ids.length === 0) return fail("Choose at least one post and an action.", 400);
  if (ids.length > 200) return fail("Please choose fewer posts at a time.", 400);
  try {
    const res = await bulkPosts(ids, action);
    refreshSite(res.slugs);
    return json({ done: res.done, skipped: res.skipped });
  } catch (err) {
    console.error("[api] bulk posts failed:", (err as Error).message);
    return fail("That could not be done. Please try again.", 500);
  }
}
