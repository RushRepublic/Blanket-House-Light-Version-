import { allow } from "@backend/ratelimit";
import { submitEnquiry } from "@backend/bookings";
import { clientIp, fail, isSameOrigin, json } from "@backend/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Public: the short enquiry form that appears under the booking widget.
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return fail("This request was blocked.", 403);
  if (Number(req.headers.get("content-length") ?? 0) > 10_000) return fail("Too large.", 413);
  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!raw) return fail("Your enquiry could not be read.", 400);
  if (typeof raw.website === "string" && raw.website.trim()) return json({ ok: true }); // hidden field: only bots fill it in
  if (!allow(`enquiry:${clientIp(req)}`, 10, 10 * 60_000)) return fail("You have sent several enquiries already. Please try again in a few minutes.", 429);
  try {
    const res = await submitEnquiry(raw);
    if (!res.ok) return json({ error: "Please check your details.", errors: res.errors }, 422);
    return json({ ok: true });
  } catch (err) {
    console.error("[enquiry] failed:", (err as Error).message);
    return fail("We could not send your enquiry just now. Please try again in a moment.", 503);
  }
}
