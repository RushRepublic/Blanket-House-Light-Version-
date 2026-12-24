import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import { journeyPage, packagesConfirmed, totalNights, type JourneyPackage } from "@/content/journeyPackages";
import { site } from "@/content/site";

const money = (n: number) => `${journeyPage.currency}${n.toLocaleString("en-IN")}`;
const nightsLabel = (n: number) => `${n} night${n > 1 ? "s" : ""}`;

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

export type Crumb = { label: string; href?: string };

// One page layout for the journeys page and every offer page, so they all look alike.
export default function PackagesView({ crumbs, h1, intro, heading, packages }: { crumbs: Crumb[]; h1: string; intro: string; heading: string; packages: JourneyPackage[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", href: "/" }, ...crumbs].map((c, i, all) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href || i === all.length - 1 ? { item: `${site.url}${c.href ?? ""}` } : {}),
    })),
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main" className="xp xf">
        <div className="wrap xf__head jv-head">
          <nav className="xp__crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map((c, i) => (
              <span key={c.label}>
                {" "}
                <span aria-hidden="true">/</span> {c.href && i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
              </span>
            ))}
          </nav>
          <h1 className="season-modal__title">{h1}</h1>
          <div className="jv-head__side">
            <p className="season-modal__intro">{intro}</p>
            {!packagesConfirmed && (
              <p className="jv-note" role="note">
                {journeyPage.notice}
              </p>
            )}
          </div>
        </div>

        <div className="wrap xf__body">
          <section className="jv-section" aria-labelledby="jv-journeys">
            <h2 id="jv-journeys" className="sr-only">{heading}</h2>
            <ul className="xf__grid jv-grid">
              {packages.map((p, i) => (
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
