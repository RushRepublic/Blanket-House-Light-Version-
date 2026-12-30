import { stays } from "@/content/site";

// TripAdvisor numbers for the three review cards (server only).
//
// Two sources, in this order:
//   1. LIVE, from the TripAdvisor Terra API (terra.tripadvisor.com), once TRIPADVISOR_API_KEY is set in the host's environment.
//      The resort location ids are built in below (from each resort's TripAdvisor address, the number after
//      "-d"); set TRIPADVISOR_LOCATION_<RESORT> only to override one. Results are cached for a week.
//   2. MANUAL, the ratings below, typed in from each resort's TripAdvisor page on the date shown. They
//      are real numbers but do not update themselves, and carry no review text. A resort switches to
//      live data automatically as soon as the API key works for it.
// If TripAdvisor is unreachable the card falls back to the manual numbers, so the section never breaks.

export type TaReview = { title: string; text: string; rating: number; by: string; date: string | null };
export type TaCard = {
  slug: string;
  name: string;
  location: string;
  rating: number;
  count: number | null;
  url: string | null;
  review: TaReview | null;
  source: "live" | "manual";
};

const API = (process.env.TRIPADVISOR_API_BASE || "https://terra.tripadvisor.com/api").replace(/\/$/, "");
const WEEK = 60 * 60 * 24 * 7;

/** Each resort's TripAdvisor page, as of the date in MANUAL_AS_OF. */
const LISTINGS: Record<string, { id: string; url: string; rating: number; count: number }> = {
  "blanket-days-thekkady": {
    id: "27138080",
    url: "https://www.tripadvisor.in/Hotel_Review-g297636-d27138080-Reviews-Blanket_Days_Resorts_Spa-Thekkady_Idukki_District_Kerala.html",
    rating: 5.0,
    count: 1733,
  },
  "blanket-riverside-munnar": {
    id: "4563110",
    url: "https://www.tripadvisor.in/Hotel_Review-g303881-d4563110-Reviews-Blanket_Riverside_Resort_Spa-Munnar_Idukki_District_Kerala.html",
    rating: 4.8,
    count: 2379,
  },
  "blanket-hotel-munnar": {
    id: "12071836",
    url: "https://www.tripadvisor.in/Hotel_Review-g8342248-d12071836-Reviews-Blanket_Hotel_Spa-Pallivasal_Munnar_Idukki_District_Kerala.html",
    rating: 4.9,
    count: 4294,
  },
};
export const MANUAL_AS_OF = "28 December 2026";

const idFor = (slug: string) => process.env[`TRIPADVISOR_LOCATION_${slug.toUpperCase().replace(/[^A-Z0-9]/g, "_")}`]?.trim() || LISTINGS[slug]?.id || "";

// Plain text only: any HTML tags a review might carry are removed, and the common entities decoded.
const text = (v: unknown, max: number) =>
  typeof v === "string"
    ? v
        .replace(/<[^>]*>/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#0?39;|&apos;/g, "'")
        .replace(/&lt;|&gt;/g, " ")
        .replace(/[\u0000-\u001f\u007f]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, max)
    : "";
const num = (v: unknown) => {
  const n = typeof v === "number" ? v : typeof v === "string" ? Number(v.replace(/,/g, "")) : NaN;
  return Number.isFinite(n) ? n : null;
};
/** Only ever link to TripAdvisor itself. */
const tripadvisorUrl = (v: unknown) => {
  try {
    const u = new URL(String(v));
    return u.protocol === "https:" && /(^|\.)tripadvisor\.[a-z.]+$/i.test(u.hostname) ? u.toString() : null;
  } catch {
    return null;
  }
};

async function get(path: string, key: string): Promise<unknown> {
  // Terra takes the key in a header (never in the address) and a version number.
  const res = await fetch(`${API}${path}${path.includes("?") ? "&" : "?"}version=1`, {
    headers: { accept: "application/json", "X-API-Key": key },
    next: { revalidate: WEEK },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`TripAdvisor answered ${res.status}`);
  return res.json();
}

/** Terra sends translated fields as a list of { language, value, primary }; take the primary one (or English). */
const pick = (v: unknown): string => {
  if (typeof v === "string") return v;
  if (!Array.isArray(v)) return "";
  const items = v.filter((x): x is Record<string, unknown> => !!x && typeof x === "object");
  const best = items.find((x) => x.primary === true) ?? items.find((x) => x.language === "en") ?? items[0];
  return typeof best?.value === "string" ? best.value : "";
};

/** Shortens a long review at a word boundary. */
function shorten(s: string, max = 300): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max * 0.6))}…`;
}

/** The "best" review: the highest star rating, then the fuller ones, then the newest. 4 stars and up only. */
export function pickBest(reviews: unknown[]): TaReview | null {
  const list = reviews
    .map((r) => {
      const o = (r ?? {}) as Record<string, unknown>;
      const user = (o.user ?? {}) as Record<string, unknown>;
      const body = text(pick(o.text), 2000);
      const date = text(o.publish_ts ?? o.published_date, 40);
      return { title: text(pick(o.title), 160), text: body, rating: num(o.rating) ?? 0, by: text(user.username, 60), date: date && !Number.isNaN(Date.parse(date)) ? date : null };
    })
    .filter((r) => r.rating >= 4 && r.text.length >= 40);
  list.sort((a, b) => b.rating - a.rating || Math.min(b.text.length, 400) - Math.min(a.text.length, 400) || (Date.parse(b.date ?? "") || 0) - (Date.parse(a.date ?? "") || 0));
  const best = list[0];
  return best ? { ...best, text: shorten(best.text), by: best.by || "A TripAdvisor guest" } : null;
}

async function liveCard(slug: string, name: string, location: string): Promise<TaCard | null> {
  const key = process.env.TRIPADVISOR_API_KEY?.trim();
  const id = idFor(slug);
  if (!key || !/^\d+$/.test(id)) return null;
  try {
    const details = (await get(`/locations/${id}`, key)) as Record<string, unknown>;
    const overall = ((details.traveler_ratings ?? {}) as Record<string, unknown>).overall as Record<string, unknown> | undefined;
    const rating = num(overall?.rating);
    if (rating === null || rating <= 0 || rating > 5) return null;
    let review: TaReview | null = null;
    try {
      const reviews = (await get(`/locations/${id}/reviews`, key)) as { data?: unknown[] };
      review = pickBest(Array.isArray(reviews.data) ? reviews.data : []);
    } catch (err) {
      console.error(`[tripadvisor] reviews for ${slug} failed:`, (err as Error).message);
    }
    return { slug, name, location, rating, count: num(overall?.count), url: tripadvisorUrl(((details.urls ?? {}) as { tripadvisor?: { main?: unknown } }).tripadvisor?.main) ?? LISTINGS[slug]?.url ?? null, review, source: "live" };
  } catch (err) {
    console.error(`[tripadvisor] ${slug} failed:`, (err as Error).message);
    return null;
  }
}

/** One card per resort: live data when available, otherwise the typed-in ratings. */
export async function getTripAdvisorCards(): Promise<TaCard[]> {
  return Promise.all(
    stays.map(async (s) => {
      const live = await liveCard(s.slug, s.short, s.location);
      if (live) return live;
      const m = LISTINGS[s.slug];
      return { slug: s.slug, name: s.short, location: s.location, rating: m.rating, count: m.count, url: m.url, review: null, source: "manual" as const };
    }),
  );
}
