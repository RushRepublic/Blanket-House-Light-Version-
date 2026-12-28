import { allow } from "@backend/ratelimit";
import { isClickKind, trackClick, trackWidgetSearch } from "@backend/bookings";
import { clientIp, fail, isSameOrigin, json } from "@backend/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Public: the website tells us when a visitor presses the booking widget or a Reserve/Call/WhatsApp/Email button.
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return fail("This request was blocked.", 403);
  if (Number(req.headers.get("content-length") ?? 0) > 4000) return fail("Too large.", 413);
  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!raw) return fail("Unreadable.", 400);
  const ip = clientIp(req);
  try {
    if (raw.type === "search") {
      if (!allow(`search:${ip}`, 20, 10 * 60_000)) return fail("Too many requests.", 429);
      return json(await trackWidgetSearch(raw));
    }
    if (isClickKind(raw.type)) {
      if (!allow(`click:${ip}`, 60, 10 * 60_000)) return fail("Too many requests.", 429);
      await trackClick(raw.type, raw.page);
      return json({ ok: true });
    }
    return fail("Unknown event.", 400);
  } catch (err) {
    console.error("[track] failed:", (err as Error).message);
    return fail("Not recorded.", 503); // the visitor's page never depends on this
  }
}
