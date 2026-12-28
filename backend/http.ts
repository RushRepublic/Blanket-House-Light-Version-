import { SESSION_COOKIE, SESSION_DAYS, readSession } from "./auth";
import type { AdminUser } from "./shared";

// Small helpers for the JSON API: replies, cookies and the "is this request allowed?" checks.

export const json = (data: unknown, status = 200, headers: Record<string, string> = {}) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });

export const fail = (error: string, status: number, extra: Record<string, unknown> = {}) => json({ error, ...extra }, status);

export function cookieValue(req: Request, name: string): string | null {
  const header = req.headers.get("cookie");
  if (!header) return null;
  for (const part of header.split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return null;
}

export function sessionCookie(token: string): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_DAYS * 24 * 60 * 60}${secure}`;
}
export const clearSessionCookie = () => `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;

export function clientIp(req: Request): string {
  return (req.headers.get("x-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip") || "local").trim();
}

/** Writes (POST/PUT/DELETE) must come from this site's own pages, never from another website. */
export function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // same-origin fetches from some browsers omit it; the cookie is SameSite=Lax as well
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  try {
    return !host || new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function adminFromRequest(req: Request): Promise<AdminUser | null> {
  return readSession(cookieValue(req, SESSION_COOKIE));
}

/** Use at the top of every protected endpoint: returns the admin, or the error response to send back. */
export async function requireAdmin(req: Request, opts: { write?: boolean } = {}): Promise<{ admin: AdminUser } | { response: Response }> {
  if (opts.write && !isSameOrigin(req)) return { response: fail("This request was blocked.", 403) };
  let admin: AdminUser | null = null;
  try {
    admin = await adminFromRequest(req);
  } catch (err) {
    console.error("[api] session check failed:", (err as Error).message);
    return { response: fail("The service is not available right now.", 503) };
  }
  if (!admin) return { response: fail("Please log in again.", 401) };
  return { admin };
}
