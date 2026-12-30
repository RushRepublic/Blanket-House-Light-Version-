// Types and small helpers shared by the backend, the public website and the admin app.
// No secrets and no server-only code in here: the admin app imports this file directly.

export const POST_CATEGORIES = ["History", "Wildlife", "Nature", "Routing", "Food", "Wellness", "Culture", "Travel tips"] as const;

/** Address of an uploaded photo. `small` is the cut-down version used on cards and lists. */
export const mediaUrl = (id: number, small = false) => `/media/${id}${small ? "-s" : ""}`;

/** "Misty Mornings in Munnar!" -> "misty-mornings-in-munnar" */
export function slugify(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120)
    .replace(/-+$/g, "");
}

export const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

export type PostStatus = "draft" | "published";

/** A blog post as the website and the admin app see it. */
export type Post = {
  id: number;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  body: string; // cleaned HTML
  coverId: number | null;
  coverAlt: string;
  coverUrl: string;
  coverThumbUrl: string;
  status: PostStatus;
  publishedAt: string | null; // ISO, UTC
  seoTitle: string;
  seoDescription: string;
  createdAt: string;
  updatedAt: string;
};

/** What the admin app sends when it saves a post. */
export type PostPayload = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  body: string;
  coverId: number | null;
  coverAlt: string;
  status: PostStatus;
  publishedAt: string | null; // ISO
  seoTitle: string;
  seoDescription: string;
};

export type FieldErrors = Partial<Record<keyof PostPayload | "form", string>>;

export type AdminUser = { id: number; email: string };

// ---------- Bookings ----------

/** The resorts a booking can be for. "all" is what the website's booking widget sends when no resort is picked. */
export const STAY_OPTIONS = [
  { slug: "blanket-days-thekkady", label: "Blanket Days, Thekkady" },
  { slug: "blanket-riverside-munnar", label: "Blanket Riverside, Munnar" },
  { slug: "blanket-hotel-munnar", label: "Blanket Hotel, Munnar" },
  { slug: "all", label: "Any resort" },
] as const;
export const stayLabel = (slug: string) => STAY_OPTIONS.find((s) => s.slug === slug)?.label ?? (slug || "Any resort");

/** widget = someone pressed "Begin your stay"; form = they also left contact details; manual = added by staff. */
export type BookingSource = "widget" | "form" | "manual";
export type BookingStatus = "new" | "confirmed" | "cancelled";
export const BOOKING_SOURCES: { value: BookingSource; label: string }[] = [
  { value: "widget", label: "Booking widget" },
  { value: "form", label: "Enquiry form" },
  { value: "manual", label: "Added by staff" },
];
export const BOOKING_STATUSES: { value: BookingStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "confirmed", label: "Confirmed" },
  { value: "cancelled", label: "Cancelled" },
];
export const sourceLabel = (s: string) => BOOKING_SOURCES.find((x) => x.value === s)?.label ?? s;

export type Booking = {
  id: number;
  source: BookingSource;
  status: BookingStatus;
  stay: string;
  guestName: string;
  email: string;
  phone: string;
  checkIn: string | null; // YYYY-MM-DD
  checkOut: string | null;
  guests: string;
  notes: string;
  page: string;
  createdAt: string; // ISO, UTC
};

export type BookingPayload = Omit<Booking, "id" | "page" | "createdAt">;
export type BookingErrors = Partial<Record<keyof BookingPayload | "form", string>>;

export type ClickKind = "reserve" | "call" | "whatsapp" | "email";
export const CLICK_KINDS: { value: ClickKind; label: string }[] = [
  { value: "reserve", label: "Reserve button" },
  { value: "call", label: "Call" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
];

export type DashboardStats = {
  totals: { all: number; today: number; week: number; month: number; confirmed: number; cancelled: number };
  bySource: Record<BookingSource, number>;
  byStay: { stay: string; count: number }[];
  daily: { date: string; widget: number; form: number; manual: number }[]; // last 30 days, oldest first
  clicks: Record<ClickKind, number>; // last 30 days
  recent: Booking[];
};

/**
 * Checks a phone number typed on a public form. Returns a message for the guest, or null when it looks real.
 * Rejects made-up numbers: one digit repeated (9999999999), straight runs up or down (1234567890, 9876543210),
 * repeating patterns (9898989898, 1231231231) and numbers with too few different digits.
 * Indian numbers (10 digits, optional +91 / 91 / 0) must start with 6-9; other countries just need 7-15 digits.
 */
export function phoneProblem(input: string): string | null {
  const msg = "Please enter a valid phone number.";
  const raw = input.trim();
  if (!raw) return null;
  if (!/^\+?[\d\s().-]+$/.test(raw)) return msg;
  let d = raw.replace(/\D/g, "");
  let indian = false;
  if (raw.startsWith("+")) {
    if (d.startsWith("91")) {
      d = d.slice(2);
      indian = true;
    }
  } else if (d.length === 12 && d.startsWith("91")) {
    d = d.slice(2);
    indian = true;
  } else if (d.length === 11 && d.startsWith("0")) {
    d = d.slice(1);
    indian = true;
  } else if (d.length === 10) {
    indian = true;
  }
  if (indian) {
    if (d.length !== 10 || !/^[6-9]/.test(d)) return msg;
  } else if (d.length < 7 || d.length > 15) {
    return msg;
  }
  // too few different digits
  if (new Set(d).size < (d.length >= 9 ? 4 : 3)) return msg;
  // the same digit six or more times in a row
  if (/(\d)\1{5,}/.test(d)) return msg;
  // seven or more digits in a straight run, up or down (9 -> 0 and 0 -> 9 count as neighbours)
  let up = 1;
  let down = 1;
  for (let i = 1; i < d.length; i++) {
    const diff = (Number(d[i]) - Number(d[i - 1]) + 10) % 10;
    up = diff === 1 ? up + 1 : 1;
    down = diff === 9 ? down + 1 : 1;
    if (up >= 7 || down >= 7) return msg;
  }
  // a short pattern repeated all the way through (e.g. 98 98 98 98 98)
  for (let p = 2; p <= 5; p++) {
    if (d.length >= p * 2 && [...d].every((c, i) => i < p || c === d[i - p])) return msg;
  }
  return null;
}
