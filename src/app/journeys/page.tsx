import type { Metadata } from "next";
import Link from "next/link";
import "@/properties/_core/property.css";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import OffersList from "@/properties/_core/components/OffersList";
import { journeyPage } from "@/content/journeyPackages";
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
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
      </main>
      <Footer />
    </>
  );
}
