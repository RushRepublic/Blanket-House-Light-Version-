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
