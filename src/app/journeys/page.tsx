import type { Metadata } from "next";
import Link from "next/link";
import "@/properties/_core/property.css";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import OffersList from "@/properties/_core/components/OffersList";
import { journeyGuide, journeyPage } from "@/content/journeyPackages";
import { propertyOffers } from "@/content/propertyOffers";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: journeyPage.metaTitle,
  description: journeyPage.metaDescription,
  alternates: { canonical: journeyPage.path },
  openGraph: { title: journeyPage.metaTitle, description: journeyPage.metaDescription, url: journeyPage.path },
};

export default function JourneysPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: journeyPage.keyword, item: `${site.url}${journeyPage.path}` },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: journeyGuide.tips.map((t) => ({ "@type": "Question", name: t.q, acceptedAnswer: { "@type": "Answer", text: t.a } })),
  };
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <main id="main" className="xp xf">
        <div className="wrap xf__head jv-head">
          <nav className="xp__crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>{journeyPage.keyword}</span>
          </nav>
          <h1 className="season-modal__title">{journeyPage.h1}</h1>
          <div className="jv-head__side">
            <p className="season-modal__intro">{journeyPage.intro}</p>
          </div>
        </div>
        <section className="wrap jv-guide" aria-labelledby="jv-when">
          <h2 id="jv-when" className="h2">{journeyGuide.heading}</h2>
          <p className="season-modal__intro">{journeyGuide.lede}</p>
          <div className="jv-guide__seasons">
            {journeyGuide.seasons.map((x) => (
              <article key={x.name} className="jv-guide__card">
                <p className="jv-guide__eyebrow">{x.tag}</p>
                <h3 className="h3">{x.name}</h3>
                <p>{x.text}</p>
              </article>
            ))}
          </div>
          <div className="jv-guide__places">
            {journeyGuide.places.map((x) => (
              <article key={x.name} className="jv-guide__card">
                <h3 className="h3">{x.name}</h3>
                <p>{x.text}</p>
                <p className="jv-guide__stay">Stay at {x.stay}</p>
                <Link href={x.guide} className="text-link">{x.guideLabel}</Link>
              </article>
            ))}
          </div>
        </section>
        <div className="wrap xf__body of">
          <h2 className="sr-only">{journeyPage.packagesHeading}</h2>
          <OffersList bare items={propertyOffers.map((c) => ({ offer: c.offer, contactHref: c.contactHref, resort: c.resort, place: c.place }))} />
          <ul className="of-list">
            <li className="of-item">
              <div className="of-own">
                <div>
                  <h2 className="of-ticket__title">Looking for something different?</h2>
                  <p className="of-ticket__text">More nights, a celebration, a family room or a stay across two resorts. Tell us your dates and we will plan it around you.</p>
                </div>
                <Link href="/#book" className="btn btn--gold">Plan my stay</Link>
              </div>
            </li>
          </ul>
        </div>
        <section className="wrap jv-guide" aria-labelledby="jv-tips">
          <h2 id="jv-tips" className="h2">Planning tips</h2>
          <div className="pp-faq__list">
            {journeyGuide.tips.map((t) => (
              <details key={t.q} className="pp-faq__item">
                <summary>{t.q}</summary>
                <p>{t.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
