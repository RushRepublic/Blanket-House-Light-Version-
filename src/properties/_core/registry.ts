import type { PageKey, Property } from "./types";
import { blanketDays } from "../blanket-days/property";
import { blanketRiverside } from "../blanket-riverside/property";
import { blanketHotel } from "../blanket-hotel/property";
import { propertyPath } from "./paths";

export { propertyPath };

// The list of resorts. To add one: create src/properties/<slug>/ (copy blanket-days as a starting point)
// and add it here. Routes, menus, the sitemap and search markup all read this list.
export const properties: Property[] = [blanketDays, blanketRiverside, blanketHotel];

export const propertySlugs = properties.map((p) => p.slug);

export function getProperty(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

/** Pages this resort actually has content for, in menu order, ready to render as links. */
export function menuLinks(property: Property): { label: string; href: string; page: PageKey | "home" }[] {
  return property.menu
    .filter((m) => m.page === "home" || property.content[m.page])
    .map((m) => ({ label: m.label, href: propertyPath(property, m.page), page: m.page }));
}

/** Every public address of every resort, for the sitemap. */
export function propertyPaths(): string[] {
  return properties.flatMap((p) => [
    propertyPath(p),
    ...menuLinks(p).filter((l) => l.page !== "home").map((l) => l.href),
    ...(p.content.privacy ? [propertyPath(p, "privacy")] : []),
    ...(p.content.rooms?.rooms ?? []).filter((r) => r.detail).map((r) => `${propertyPath(p, "rooms")}/${r.id}`),
    ...(p.content.offers?.offers ?? []).map((o) => `${propertyPath(p, "offers")}/${o.id}`),
  ]);
}
