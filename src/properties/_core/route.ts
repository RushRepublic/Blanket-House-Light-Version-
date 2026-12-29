import { notFound } from "next/navigation";
import { getProperty } from "./registry";
import type { PageKey, Property } from "./types";

/** What Next.js hands every route under /[property]. */
export type PropertyParams = { params: Promise<{ property: string }> };

/** The resort for this address, or a 404 if there is no such resort (or it has no such page). */
export async function propertyFrom(params: PropertyParams["params"], page?: PageKey): Promise<Property> {
  const { property: slug } = await params;
  const property = getProperty(slug);
  if (!property || (page && !property.content[page])) notFound();
  return property;
}
