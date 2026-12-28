import { clearSessionCookie, json } from "@backend/http";

export const dynamic = "force-dynamic";

export async function POST() {
  return json({ ok: true }, 200, { "Set-Cookie": clearSessionCookie() });
}
