import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import ExperienceFilter, { type ExperienceCard, type FilterHeading } from "@/components/ExperienceFilter";
import { experiences, site } from "@/content/site";
import { experiencesIndex as indexSeo, experiencePages, experienceDetails } from "@/content/experiencePages";
import { photos, properties } from "@/content/photos";

// One card per activity that has a photo. Activities without a photo are left out on purpose.
function buildCards(): ExperienceCard[] {
  const cards: ExperienceCard[] = [];
  for (const e of experiences) {
    if (!e.slug) continue;
    const d = experienceDetails[e.slug];
    if (!d) continue;
    for (const a of d.activities) {
      if (!a.photo) continue;
      const ph = photos[a.photo];
      const prop = properties[ph.property];
      cards.push({
        id: `${e.slug}-${a.name}-${a.photo}`,
        title: a.name,
        text: a.text,
        theme: e.title,
        themeSlug: e.slug,
        property: ph.property,
        propertyShort: `${prop.name.replace(" Resort & Spa", "")}, ${prop.place}`,
        image: ph.image,
        alt: ph.alt,
        focus: ph.focus,
      });
    }
  }
  return cards;
}

const full = (t: string) => `${t} | ${site.name}`;

export default function ExperiencesView({ slug }: { slug?: string }) {
  const cards = buildCards();
  const headings: Record<string, FilterHeading> = { all: { h1: indexSeo.h1, title: full(indexSeo.metaTitle) } };
  for (const [s, p] of Object.entries(experiencePages)) headings[s] = { h1: p.h1, title: full(p.metaTitle) };

  const path = slug ? `/experiences/${slug}` : "/experiences";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Experiences", item: `${site.url}/experiences` },
          ...(slug ? [{ "@type": "ListItem", position: 3, name: headings[slug].h1, item: `${site.url}${path}` }] : []),
        ],
      },
      {
        "@type": "ItemList",
        itemListElement: cards
          .filter((c) => !slug || c.themeSlug === slug)
          .map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title })),
      },
    ],
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main" className="xp xf">
        <ExperienceFilter cards={cards} initialTheme={slug ?? "all"} headings={headings} />
      </main>
      <Footer />
    </>
  );
}
