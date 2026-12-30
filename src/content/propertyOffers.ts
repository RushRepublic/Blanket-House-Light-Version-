import { properties } from "@/properties/_core/registry";
import { propertyPath } from "@/properties/_core/paths";
import type { Offer } from "@/properties/_core/types";
import type { PackageTag } from "./journeyPackages";

// The real packages of each resort, read from the resort's own offers content (src/properties/<resort>/content/offers.ts).
// Change a package there and it changes both on the resort's page and on the main site's /offers page.
export type PropertyOfferCard = {
  id: string;
  offer: Offer;
  resort: string; // e.g. "Blanket Hotel & Spa"
  place: string; // Munnar | Thekkady
  contactHref: string; // the resort's contact page
  tags: PackageTag[];
};

// Which themed pages (honeymoon / family) list each package. "journey" means "every package" (the Kerala packages page).
const THEMES: Record<string, PackageTag[]> = {
  "blanket-days/honeymoon": ["honeymoon"],
  "blanket-days/family": ["family"],
  "blanket-riverside/romantic-rendezvous": ["honeymoon"],
  "blanket-riverside/riverside-royale-escape": ["honeymoon"],
  "blanket-hotel/bliss": ["family"],
  "blanket-hotel/alluring-experience": ["honeymoon"],
  "blanket-hotel/honeymoon": ["honeymoon"],
  "blanket-hotel/unmatched-luxury": ["honeymoon"],
};

export const propertyOffers: PropertyOfferCard[] = properties.flatMap((p) =>
  (p.content.offers?.offers ?? []).map((o) => ({
    // package ids repeat between resorts (both Days and Hotel have a "honeymoon"), so the card id adds the resort
    id: `${p.slug}-${o.id}`,
    offer: { ...o, id: `${p.slug}-${o.id}` },
    resort: p.name,
    place: p.place,
    contactHref: propertyPath(p, "contact"),
    tags: ["journey" as PackageTag, ...(THEMES[`${p.slug}/${o.id}`] ?? [])],
  })),
);
