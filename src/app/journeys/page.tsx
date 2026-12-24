import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import { journeyPage, journeyPackages, packagesConfirmed, totalNights } from "@/content/journeyPackages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: journeyPage.metaTitle,
  description: journeyPage.metaDescription,
  alternates: { canonical: journeyPage.path },
  openGraph: { title: journeyPage.metaTitle, description: journeyPage.metaDescription, url: journeyPage.path },
};

const money = (n: number) => `${journeyPage.currency}${n.toLocaleString("en-IN")}`;
// "2N Munnar → 2N Munnar → 2N Thekkady" reads better as "4N Munnar → 2N Thekkady".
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
const nightsLabel = (n: number) => `${n} night${n > 1 ? "s" : ""}`;

export default function JourneysPage() {
  const crumbs = {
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <main id="main" className="xp xf">
        <div className="wrap xf__head jv-head">
          <nav className="xp__crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>{journeyPage.keyword}</span>
          </nav>
          <h1 className="season-modal__title">{journeyPage.h1}</h1>
          <div className="jv-head__side">
            <p className="season-modal__intro">{journeyPage.intro}</p>
            {!packagesConfirmed && (
              <p className="jv-note" role="note">
                {journeyPage.notice}
              </p>
            )}
          </div>
        </div>

        <div className="wrap xf__body">
          <section className="jv-section" aria-labelledby="jv-journeys">
            <h2 id="jv-journeys" className="sr-only">{journeyPage.packagesHeading}</h2>

            <ul className="xf__grid jv-grid">
              {journeyPackages.map((p, i) => (
                <li key={p.slug} className="xf-card" id={p.slug}>
                  <article className="xf-card__link">
                    <span className="story-card__frame xf-card__frame">
                      <Image src={p.cover.image} alt={p.cover.alt} fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 34vw" quality={80} placeholder="blur" priority={i < 3} />
                      <span className="xf-card__chip">{nightsLabel(totalNights(p))}</span>
                      <span className="xf-card__prop">
                        <i aria-hidden="true" />
                        {routeLabel(p.segments)}
                      </span>
                    </span>
                    <span className="xf-card__body">
                      <h3 className="xf-card__title">{p.name}</h3>
                      <p className="xf-card__text">{p.tagline}</p>
                      <p className="jv-resorts">{[...new Set(p.segments.map((x) => x.resort.replace("Blanket ", "").replace(" Resort & Spa", "")))].join(" · ")}</p>
                      <span className="jv-foot">
                        <span className="jv-price">
                          From <strong>{money(p.fromPrice)}</strong>
                          <small>
                            {journeyPage.priceUnit}
                            {!packagesConfirmed ? ", indicative" : ""}
                          </small>
                        </span>
                        <Link href="/#book" className="text-link">
                          Enquire
                        </Link>
                      </span>
                    </span>
                  </article>
                </li>
              ))}
              <li className="jv-own">
                <h3 className="xf-card__title">Your own mix</h3>
                <p className="jv-own__text">More nights in one place, a honeymoon villa or a family room. Tell us your dates and we will plan it.</p>
                <p className="jv-own__note">{journeyPage.driveNote}</p>
                <Link href="/#book" className="btn btn--gold">
                  Plan my journey
                </Link>
              </li>
            </ul>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}
