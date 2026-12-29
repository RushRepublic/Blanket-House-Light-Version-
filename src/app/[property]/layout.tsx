import "@/properties/_core/property.css";
import PageEffects from "@/properties/_core/components/PageEffects";
import PropertyFooter from "@/properties/_core/components/PropertyFooter";
import PropertyHeader from "@/properties/_core/components/PropertyHeader";
import { menuLinks, propertySlugs } from "@/properties/_core/registry";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { resortSchema } from "@/properties/_core/seo";

// Every resort (/blanket-days, …) is served by this one set of routes. Only the slugs in the registry exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return propertySlugs.map((property) => ({ property }));
}

export default async function PropertyLayout({ children, params }: { children: React.ReactNode } & PropertyParams) {
  const property = await propertyFrom(params);
  // Only plain details go to the client-side menu, never the page content.
  const { slug, name, shortName, place, bookingUrl, contact, social } = property;
  const links = menuLinks(property)
    .filter((l) => l.page !== "home")
    .map(({ label, href }) => ({ label, href }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(resortSchema(property)).replace(/</g, "\\u003c") }} />
      <PropertyHeader property={{ slug, name, shortName, place, bookingUrl, contact, social }} links={links} />
      <PageEffects />
      <main id="main" className="pp">
        {children}
      </main>
      <PropertyFooter slug={slug} />
    </>
  );
}
