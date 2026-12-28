import { NextResponse } from "next/server";
import { loadMedia } from "@backend/storage";

// Serves photos uploaded in the admin. "12" is the full-size photo, "12-s" the smaller one used on cards.
// A photo's content never changes once uploaded, so browsers and CDNs may keep it for a year.
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id: raw } = await params;
  const m = /^(\d+)(-s)?$/.exec(raw);
  if (!m) return new NextResponse("Not found", { status: 404 });
  const small = Boolean(m[2]);
  let found: Awaited<ReturnType<typeof loadMedia>> = null;
  try {
    found = await loadMedia(Number(m[1]), small);
  } catch (err) {
    console.error("[media] read failed:", (err as Error).message);
    return new NextResponse("Unavailable", { status: 503 });
  }
  if (!found) return new NextResponse("Not found", { status: 404 });
  return new NextResponse(new Uint8Array(found.bytes), {
    headers: {
      "Content-Type": found.mime,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
