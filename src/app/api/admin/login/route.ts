import { verifyLogin, signSession } from "@backend/auth";
import { clientIp, fail, json, sessionCookie } from "@backend/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { email?: unknown; password?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!email || !password) return fail("Please enter your email and password.", 400);
  try {
    const result = await verifyLogin(email, password, clientIp(req));
    if (!result.ok) return fail(result.error, result.error.startsWith("Too many") ? 429 : 401);
    return json({ admin: result.admin }, 200, { "Set-Cookie": sessionCookie(await signSession(result.admin, result.version)) });
  } catch (err) {
    console.error("[api] login failed:", (err as Error).message);
    return fail("The login could not be checked right now. Please try again in a moment.", 503);
  }
}
