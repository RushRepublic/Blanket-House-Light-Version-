import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { execute, query } from "./db";
import type { AdminUser } from "./shared";

// Admin login: a password (bcrypt-hashed in the database) plus a signed, HTTP-only session cookie.
// Required settings (in .env locally, in the hosting panel / server when live):
//   SESSION_SECRET   a long random string (32+ characters). Changing it logs everyone out.
// Optional, used once to create the first admin when the admins table is empty:
//   ADMIN_EMAIL, ADMIN_PASSWORD

export const SESSION_COOKIE = "bh_admin";
export const SESSION_DAYS = 7;

function secretKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    if (process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET must be set to a random string of at least 32 characters.");
    return new TextEncoder().encode("development-only-secret-change-me-0123456789");
  }
  return new TextEncoder().encode(secret);
}

export async function signSession(admin: AdminUser, version: number): Promise<string> {
  return new SignJWT({ email: admin.email, sv: version })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(admin.id))
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(secretKey());
}

/** The admin a session cookie value belongs to, or null if it is missing, forged, expired or the account is gone. */
export async function readSession(token: string | null | undefined): Promise<AdminUser | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ["HS256"] });
    const id = Number(payload.sub);
    if (!id || typeof payload.email !== "string") return null;
    // The account must still exist and the login must be from the current "session version": removing an admin or
    // changing the password ends every older login straight away.
    const rows = await query<{ session_version: number }>(`SELECT session_version FROM admins WHERE id = ? LIMIT 1`, [id]);
    return rows.length && Number(rows[0].session_version) === Number(payload.sv) ? { id, email: payload.email } : null;
  } catch {
    return null;
  }
}

// ---------- Passwords ----------

export const MIN_PASSWORD = 10;
export const hashPassword = (plain: string) => bcrypt.hash(plain, 12);

export function passwordProblem(plain: string): string | null {
  if (plain.length < MIN_PASSWORD) return `Use at least ${MIN_PASSWORD} characters.`;
  if (!/[a-z]/i.test(plain) || !/\d/.test(plain)) return "Use a mix of letters and numbers.";
  return null;
}

type AdminRow = { id: number; email: string; password_hash: string; session_version: number };

async function bootstrapAdmin(): Promise<void> {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;
  const [{ n }] = await query<{ n: number }>(`SELECT COUNT(*) AS n FROM admins`);
  if (Number(n) > 0) return;
  await execute(`INSERT INTO admins (email, password_hash) VALUES (?, ?)`, [email, await hashPassword(password)]);
}

// ---------- Login attempts: slow down guessing ----------

const attempts = new Map<string, { count: number; first: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 6;

function throttled(key: string): boolean {
  const a = attempts.get(key);
  if (!a) return false;
  if (Date.now() - a.first > WINDOW_MS) {
    attempts.delete(key);
    return false;
  }
  return a.count >= MAX_ATTEMPTS;
}
function recordFailure(key: string) {
  const a = attempts.get(key);
  if (!a || Date.now() - a.first > WINDOW_MS) attempts.set(key, { count: 1, first: Date.now() });
  else a.count++;
}

let dummy: string | undefined;
const dummyHash = () => (dummy ??= bcrypt.hashSync("not-a-real-password", 12));

export type LoginResult = { ok: true; admin: AdminUser; version: number } | { ok: false; error: string };

export async function verifyLogin(emailRaw: string, password: string, ip: string): Promise<LoginResult> {
  const email = emailRaw.trim().toLowerCase();
  const key = `${ip}|${email}`;
  if (throttled(key)) return { ok: false, error: "Too many attempts. Please wait 15 minutes and try again." };

  await bootstrapAdmin();
  const rows = await query<AdminRow>(`SELECT id, email, password_hash, session_version FROM admins WHERE email = ? LIMIT 1`, [email]);
  // Compare against a dummy hash when the email is unknown, so timing does not reveal which emails exist.
  const good = await bcrypt.compare(password, rows[0]?.password_hash ?? dummyHash());
  if (!rows[0] || !good) {
    recordFailure(key);
    return { ok: false, error: "That email or password is not right." };
  }
  attempts.delete(key);
  return { ok: true, admin: { id: rows[0].id, email: rows[0].email }, version: Number(rows[0].session_version) };
}

/** Returns an error message, or the new session version on success (every older login stops working). */
export async function changePassword(adminId: number, current: string, next: string): Promise<{ error: string } | { version: number }> {
  const rows = await query<AdminRow>(`SELECT id, email, password_hash, session_version FROM admins WHERE id = ? LIMIT 1`, [adminId]);
  if (!rows[0] || !(await bcrypt.compare(current, rows[0].password_hash))) return { error: "Your current password is not right." };
  const problem = passwordProblem(next);
  if (problem) return { error: problem };
  const version = Number(rows[0].session_version) + 1;
  await execute(`UPDATE admins SET password_hash = ?, session_version = ? WHERE id = ?`, [await hashPassword(next), version, adminId]);
  return { version };
}
