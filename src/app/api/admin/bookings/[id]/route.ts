import { deleteBooking, getBooking, saveBooking, setBookingStatus } from "@backend/bookings";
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
  const booking = id ? await getBooking(id) : null;
  return booking ? json({ booking }) : fail("That booking was not found.", 404);
}

// PUT saves the whole booking form; PATCH changes only the status (the dropdown in the list).
export async function PUT(req: Request, ctx: Ctx) {
  const auth = await requireAdmin(req, { write: true });
  if ("response" in auth) return auth.response;
  const id = await parseId(ctx);
  if (!id) return fail("That booking was not found.", 404);
  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!raw) return fail("The booking could not be read.", 400);
  try {
    const res = await saveBooking(id, raw);
    if (!res.ok) return json({ error: "Some details need attention.", errors: res.errors }, res.status);
    return json({ booking: res.booking });
  } catch (err) {
    console.error("[api] booking update failed:", (err as Error).message);
    return json({ error: "The booking could not be saved. Please try again.", errors: { form: "The booking could not be saved. Please try again." } }, 500);
  }
}

export async function PATCH(req: Request, ctx: Ctx) {
  const auth = await requireAdmin(req, { write: true });
  if ("response" in auth) return auth.response;
  const id = await parseId(ctx);
  if (!id) return fail("That booking was not found.", 404);
  const raw = (await req.json().catch(() => null)) as { status?: unknown } | null;
  const booking = await setBookingStatus(id, raw?.status);
  return booking ? json({ booking }) : fail("The status could not be changed.", 400);
}

export async function DELETE(req: Request, ctx: Ctx) {
  const auth = await requireAdmin(req, { write: true });
  if ("response" in auth) return auth.response;
  const id = await parseId(ctx);
  if (!id) return fail("That booking was not found.", 404);
  await deleteBooking(id);
  return json({ ok: true });
}
