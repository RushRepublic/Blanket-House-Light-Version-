import type { PageKey, Property } from "./types";

// Address building only: no content and no photos, so client components can import it without
// pulling a resort's whole content into the browser.

/** /blanket-days, /blanket-days/rooms … ("home" is the resort's front page). */
export function propertyPath(property: Pick<Property, "slug">, page: PageKey | "home" = "home"): string {
  return page === "home" ? `/${property.slug}` : `/${property.slug}/${page}`;
}
