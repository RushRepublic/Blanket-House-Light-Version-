import { changePassword, signSession } from "@backend/auth";
import { fail, json, requireAdmin, sessionCookie } from "@backend/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const auth = await requireAdmin(req, { write: true });
  if ("response" in auth) return auth.response;
  const b = (await req.json().catch(() => null)) as { current?: unknown; next?: unknown; again?: unknown } | null;
  const current = typeof b?.current === "string" ? b.current : "";
  const next = typeof b?.next === "string" ? b.next : "";
  if (next !== b?.again) return fail("The two new passwords do not match.", 422);
  const result = await changePassword(auth.admin.id, current, next);
  if ("error" in result) return fail(result.error, 422);
  // Every older login stops working; this one is renewed so the person changing the password stays logged in.
  return json({ ok: true }, 200, { "Set-Cookie": sessionCookie(await signSession(auth.admin, result.version)) });
}
