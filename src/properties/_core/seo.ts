import type { Metadata } from "next";
import { site } from "@/content/site";
import { propertyPath } from "./paths";
import type { PageKey, Property, Seo } from "./types";

/** Page title/description/canonical/social tags for one page of a resort. */
export function pageMetadata(property: Property, page: PageKey | "home", seo: Seo): Metadata {
  const url = propertyPath(property, page);
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_IN", url, siteName: property.name, title: seo.title, description: seo.description },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  };
}

/** schema.org Resort markup (what Google reads for hotel results) for a resort's pages. */
export function resortSchema(property: Property) {
  const c = property.contact;
  return {
    "@context": "https://schema.org",
    "@type": "Resort",
    name: property.name,
    url: `${site.url}${propertyPath(property)}`,
    description: property.tagline,
    telephone: c.phones[0],
    email: c.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.address.slice(0, -1).join(", "),
      addressLocality: property.place,
      addressRegion: "Kerala",
      postalCode: c.postalCode,
      addressCountry: "IN",
    },
    ...(c.geo ? { geo: { "@type": "GeoCoordinates", latitude: c.geo.lat, longitude: c.geo.lng } } : {}),
    ...(property.checkIn ? { checkinTime: property.checkIn } : {}),
    ...(property.checkOut ? { checkoutTime: property.checkOut } : {}),
    sameAs: property.social.map((s) => s.href),
    parentOrganization: { "@type": "Organization", name: site.name, url: site.url },
  };
}
