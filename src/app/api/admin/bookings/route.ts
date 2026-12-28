import { listBookings, saveBooking } from "@backend/bookings";
import { fail, json, requireAdmin } from "@backend/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if ("response" in auth) return auth.response;
  const p = new URL(req.url).searchParams;
  const get = (k: string) => p.get(k) ?? undefined;
  try {
    return json(await listBookings({ source: get("source"), status: get("status"), stay: get("stay"), q: get("q")?.trim(), from: get("from"), to: get("to") }, Number(p.get("page") || 1)));
  } catch (err) {
    console.error("[api] bookings list failed:", (err as Error).message);
    return fail("The bookings could not be loaded.", 500);
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin(req, { write: true });
  if ("response" in auth) return auth.response;
  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!raw) return fail("The booking could not be read.", 400);
  try {
    const res = await saveBooking(null, raw);
    if (!res.ok) return json({ error: "Some details need attention.", errors: res.errors }, res.status);
    return json({ booking: res.booking }, 201);
  } catch (err) {
    console.error("[api] booking create failed:", (err as Error).message);
    return json({ error: "The booking could not be saved. Please try again.", errors: { form: "The booking could not be saved. Please try again." } }, 500);
  }
}
