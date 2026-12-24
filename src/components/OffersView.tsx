import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import OfferFilter, { type OfferCard } from "@/components/OfferFilter";
import { journeyPackages, journeyPage, packagesConfirmed, totalNights } from "@/content/journeyPackages";
import { offerPages, offersIndex } from "@/content/offerPages";
import { site } from "@/content/site";

const SUFFIX = " | Blanket Hotels & Resorts";

const routeLabel = (segments: { nights: number; place: string }[]) =>
  segments
    .reduce<{ nights: number; place: string }[]>((acc, s) => {
      const last = acc[acc.length - 1];
      if (last && last.place === s.place) last.nights += s.nights;
      else acc.push({ nights: s.nights, place: s.place });
      return acc;
    }, [])
    .map((s) => `${s.nights}N ${s.place}`)
    .join(" → ");

// /offers and the three package slugs are one filterable listing; `slug` picks the tab it opens on.
export default function OffersView({ slug }: { slug?: string }) {
  const cards: OfferCard[] = journeyPackages.map((p) => ({
    id: p.slug,
    name: p.name,
    tagline: p.tagline,
    tags: p.tags,
    nights: totalNights(p),
    route: routeLabel(p.segments),
    resorts: [...new Set(p.segments.map((x) => x.resort.replace("Blanket ", "").replace(" Resort & Spa", "")))],
    image: p.cover.image,
    alt: p.cover.alt,
    price: `${journeyPage.currency}${p.fromPrice.toLocaleString("en-IN")}`,
  }));

  const headings = {
    all: { h1: offersIndex.h1, title: offersIndex.metaTitle + SUFFIX },
    ...Object.fromEntries(offerPages.map((o) => [o.slug, { h1: o.h1, title: o.metaTitle + SUFFIX }])),
  };
  const intro = { all: offersIndex.intro, ...Object.fromEntries(offerPages.map((o) => [o.slug, o.intro])) };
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
      <main id="main" className="xp xf">
        <OfferFilter
          cards={cards}
          tabs={tabs}
          initialTab={slug ?? "all"}
          headings={headings}
          intro={intro}
          meta={{ notice: packagesConfirmed ? null : journeyPage.notice, priceUnit: journeyPage.priceUnit, indicative: !packagesConfirmed, driveNote: journeyPage.driveNote }}
        />
      </main>
      <Footer />
    </>
  );
}
