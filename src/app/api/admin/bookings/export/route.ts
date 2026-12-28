import { bookingsCsv } from "@backend/bookings";
import { fail, requireAdmin } from "@backend/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Downloads the bookings (with the list's current filters) as a CSV file that opens in Excel.
export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if ("response" in auth) return auth.response;
  const p = new URL(req.url).searchParams;
  const get = (k: string) => p.get(k) ?? undefined;
  try {
    const csv = await bookingsCsv({ source: get("source"), status: get("status"), stay: get("stay"), q: get("q")?.trim(), from: get("from"), to: get("to") });
    const stamp = new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);
    return new Response(csv, {
      headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="bookings-${stamp}.csv"`, "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("[api] export failed:", (err as Error).message);
    return fail("The export failed. Please try again.", 500);
  }
}
