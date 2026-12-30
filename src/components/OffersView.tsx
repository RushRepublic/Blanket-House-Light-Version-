import "@/properties/_core/property.css";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import OfferFilter, { type OfferCard } from "@/components/OfferFilter";
import { propertyOffers } from "@/content/propertyOffers";
import { offerPages, offersIndex } from "@/content/offerPages";
import { site } from "@/content/site";

const SUFFIX = " | Blanket Hotels & Resorts";

// /offers and the three package slugs are one filterable listing; `slug` picks the tab it opens on.
// The packages are the real ones of each resort (see content/propertyOffers.ts).
export default function OffersView({ slug }: { slug?: string }) {
  const cards: OfferCard[] = propertyOffers;

  const headings = {
    all: { h1: offersIndex.h1, title: offersIndex.metaTitle + SUFFIX },
    ...Object.fromEntries(offerPages.map((o) => [o.slug, { h1: o.h1, title: o.metaTitle + SUFFIX }])),
  };
  const intro = { all: offersIndex.intro, ...Object.fromEntries(offerPages.map((o) => [o.slug, o.intro])) };
  const heroes = { all: { image: offersIndex.cover.image, alt: offersIndex.cover.alt }, ...Object.fromEntries(offerPages.map((o) => [o.slug, o.cover])) };
  const tabs = offerPages.map((o) => ({ slug: o.slug, path: o.path, label: o.label, tag: o.tag }));
  const current = offerPages.find((o) => o.slug === slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Offers", item: `${site.url}${offersIndex.path}` },
      ...(current ? [{ "@type": "ListItem", position: 3, name: current.label, item: `${site.url}${current.path}` }] : []),
    ],
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main" className="of">
        <OfferFilter
          cards={cards}
          tabs={tabs}
          initialTab={slug ?? "all"}
          headings={headings}
          heroes={heroes}
          intro={intro}
        />
      </main>
      <Footer />
    </>
  );
}
