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
