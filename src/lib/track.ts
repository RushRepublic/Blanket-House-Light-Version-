// Tells the site's own backend when a visitor uses a booking button, so the admin dashboard can count it.
// Nothing here may ever slow down or break the page: every call swallows its own errors.

type ClickKind = "reserve" | "call" | "whatsapp" | "email";

/** Fire-and-forget: survives the page navigating away (tel:, mailto:, WhatsApp). */
export function trackClick(kind: ClickKind): void {
  try {
    const body = JSON.stringify({ type: kind, page: window.location.pathname });
    if (navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) return;
    void fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
  } catch {
    /* tracking is optional */
  }
}

export type SearchInfo = { stay: string; checkin: string; checkout: string; guests: string };

/** The booking widget's "Begin your stay" button. Returns the ids needed to attach contact details later. */
export async function trackSearch(info: SearchInfo): Promise<{ id: number; token: string } | null> {
  try {
    const res = await fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "search", ...info, page: window.location.pathname }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { id?: number; token?: string };
    return data.id && data.token ? { id: data.id, token: data.token } : null;
  } catch {
    return null;
  }
}

export async function sendEnquiry(payload: Record<string, unknown>): Promise<{ ok: true } | { ok: false; error: string; errors?: Record<string, string> }> {
  try {
    const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, page: window.location.pathname }) });
    const data = (await res.json().catch(() => ({}))) as { error?: string; errors?: Record<string, string> };
    if (res.ok) return { ok: true };
    return { ok: false, error: data.error || "We could not send your enquiry. Please try again.", errors: data.errors };
  } catch {
    return { ok: false, error: "We could not reach the server. Please check your connection and try again." };
  }
}
