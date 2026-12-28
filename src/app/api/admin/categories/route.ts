import { addCategory, categoryCounts, deleteCategory, listCategories } from "@backend/posts";
import { fail, json, requireAdmin } from "@backend/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const list = async () => ({ categories: await listCategories(), counts: await categoryCounts() });

// The categories offered in the post editor, and how many posts use each.
export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if ("response" in auth) return auth.response;
  try {
    return json(await list());
  } catch (err) {
    console.error("[api] categories failed:", (err as Error).message);
    return fail("The categories could not be loaded.", 503);
  }
}

// Adds a new category straight away, so it is in the dropdown for every post from now on.
export async function POST(req: Request) {
  const auth = await requireAdmin(req, { write: true });
  if ("response" in auth) return auth.response;
  const raw = (await req.json().catch(() => null)) as { name?: unknown } | null;
  try {
    const res = await addCategory(String(raw?.name ?? ""));
    if (!res.ok) return fail(res.error, 422);
    return json({ name: res.name, ...(await list()) }, 201);
  } catch (err) {
    console.error("[api] category add failed:", (err as Error).message);
    return fail("The category could not be added. Please try again.", 500);
  }
}

// Deletes a category (only when no post uses it).
export async function DELETE(req: Request) {
  const auth = await requireAdmin(req, { write: true });
  if ("response" in auth) return auth.response;
  const raw = (await req.json().catch(() => null)) as { name?: unknown } | null;
  try {
    const res = await deleteCategory(String(raw?.name ?? ""));
    if (!res.ok) return fail(res.error, res.status);
    return json(await list());
  } catch (err) {
    console.error("[api] category delete failed:", (err as Error).message);
    return fail("The category could not be deleted. Please try again.", 500);
  }
}
