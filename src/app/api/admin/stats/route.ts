import { dashboardStats } from "@backend/bookings";
import { fail, json, requireAdmin } from "@backend/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if ("response" in auth) return auth.response;
  try {
    return json({ stats: await dashboardStats() });
  } catch (err) {
    console.error("[api] stats failed:", (err as Error).message);
    return fail("The numbers could not be loaded.", 500);
  }
}
