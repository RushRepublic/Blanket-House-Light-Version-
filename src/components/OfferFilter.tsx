"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Dropdown from "./Dropdown";

export type OfferCard = {
  id: string;
  name: string;
  tagline: string;
  tags: string[]; // journey | family | honeymoon
  bestFor: string;
  nights: number;
  legs: { nights: number; place: string }[]; // consecutive stays in the same place already merged
  resorts: string[]; // short resort names, e.g. "Riverside"
  image: StaticImageData;
  alt: string;
  price: string; // formatted, e.g. "₹36,000"
};

export type OfferTab = { slug: string; path: string; label: string; tag: string };
export type OfferHeading = { h1: string; title: string };
export type HeroImage = { image: StaticImageData; alt: string };

type Meta = { notice: string | null; priceUnit: string; indicative: boolean; driveNote: string };

const BASE = "/offers";
const nightsLabel = (n: number) => `${n} night${n > 1 ? "s" : ""}`;
const placeClass = (p: string) => (p === "Thekkady" ? "of-leg--forest" : "of-leg--hills");

export default function OfferFilter({
  cards,
  tabs,
  initialTab,
  headings,
  intro,
  heroes,
  meta,
}: {
  cards: OfferCard[];
  tabs: OfferTab[];
  initialTab: string;
  headings: Record<string, OfferHeading>;
  intro: Record<string, string>;
  heroes: Record<string, HeroImage>;
  meta: Meta;
}) {
  const [tab, setTab] = useState(initialTab);
  const [resort, setResort] = useState("all");
  const [nights, setNights] = useState("all");

  const pathFor = (slug: string) => (slug === "all" ? BASE : tabs.find((t) => t.slug === slug)?.path ?? BASE);
  const count = (slug: string) => (slug === "all" ? cards.length : cards.filter((c) => c.tags.includes(tabs.find((t) => t.slug === slug)?.tag ?? "")).length);

  // Back / forward buttons: read the tab from the address bar.
  useEffect(() => {
    const onPop = () => {
      const path = window.location.pathname.replace(/\/+$/, "");
      setTab(tabs.find((t) => t.path === path)?.slug ?? "all");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [tabs]);

  const choose = (slug: string) => {
    setTab(slug);
    window.history.pushState(null, "", pathFor(slug));
    document.title = headings[slug]?.title ?? document.title;
  };

  const resorts = useMemo(() => [...new Set(cards.flatMap((c) => c.resorts))], [cards]);
  const lengths = useMemo(() => [...new Set(cards.map((c) => c.nights))].sort((a, b) => a - b), [cards]);

  const activeTag = tabs.find((t) => t.slug === tab)?.tag;
  const shown = cards.filter(
    (c) => (!activeTag || c.tags.includes(activeTag)) && (resort === "all" || c.resorts.includes(resort)) && (nights === "all" || String(c.nights) === nights),
  );
  const filtered = tab !== "all" || resort !== "all" || nights !== "all";
  const head = headings[tab] ?? headings.all;
  const current = tabs.find((t) => t.slug === tab);

  return (
    <>
      <section className="of-hero" aria-labelledby="of-title">
        <div className="of-hero__bg" aria-hidden="true">
        {Object.entries(heroes).map(([key, h]) => (
          <Image key={key} src={h.image} alt="" fill sizes="100vw" quality={70} placeholder="blur" priority={key === initialTab} className="of-hero__img" data-on={key === tab} aria-hidden="true" />
        ))}
        <div className="of-hero__shade" />
        </div>

        <div className="wrap of-hero__inner">
          <nav className="of-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
            {tab === "all" ? (
              <span>Offers</span>
            ) : (
              <>
                <Link href={BASE} onClick={(e) => { e.preventDefault(); choose("all"); }}>Offers</Link> <span aria-hidden="true">/</span> <span>{current?.label}</span>
              </>
            )}
          </nav>
          <h1 id="of-title" className="of-hero__title">{head.h1}</h1>
          <p className="of-hero__intro">{intro[tab] ?? intro.all}</p>
          {meta.notice && (
            <p className="of-hero__note" role="note">
              {meta.notice}
            </p>
          )}

          <div className="of-controls">
            <div className="of-tabs" role="tablist" aria-label="Filter by package type">
              <button type="button" role="tab" aria-selected={tab === "all"} className="of-tab" data-active={tab === "all"} onClick={() => choose("all")}>
                All offers <b>{count("all")}</b>
              </button>
              {tabs.map((t) => (
                <button key={t.slug} type="button" role="tab" aria-selected={tab === t.slug} className="of-tab" data-active={tab === t.slug} onClick={() => choose(t.slug)}>
                  {t.label} <b>{count(t.slug)}</b>
                </button>
              ))}
            </div>
            <div className="xf__selects">
              <Dropdown label="Filter by resort" value={resort} onChange={setResort} options={[{ value: "all", label: "All resorts" }, ...resorts.map((r) => ({ value: r, label: r }))]} />
              <Dropdown label="Filter by length of stay" value={nights} onChange={setNights} options={[{ value: "all", label: "Any length" }, ...lengths.map((n) => ({ value: String(n), label: nightsLabel(n) }))]} />
            </div>
          </div>
        </div>
      </section>

      <div className="wrap of-body">
        <div className="of-status" aria-live="polite">
          <span>
            Showing {shown.length} of {cards.length} packages
          </span>
          {filtered && (
            <button type="button" className="xf__reset" onClick={() => { choose("all"); setResort("all"); setNights("all"); }}>
              Reset filters
            </button>
          )}
        </div>

        {shown.length === 0 ? (
          <p className="xf__empty">No packages match these filters. Try another resort or length of stay, or reset the filters.</p>
        ) : (
          <ul className="of-list">
            {shown.map((c, i) => (
              <li key={c.id} className="of-item">
                <article className="of-ticket">
                  <div className="of-ticket__media">
                    <Image src={c.image} alt={c.alt} fill sizes="(max-width: 800px) 92vw, 280px" quality={75} placeholder="blur" priority={i < 2} />
                    <span className="of-ticket__no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  </div>

                  <div className="of-ticket__main">
                    <p className="of-ticket__meta">
                      <strong>{nightsLabel(c.nights)}</strong> · {c.bestFor}
                    </p>
                    <h2 className="of-ticket__title">{c.name}</h2>
                    <p className="of-ticket__text">{c.tagline}</p>

                    <ol className="of-route" aria-label={`Route: ${c.legs.map((l) => `${l.nights} nights ${l.place}`).join(", then ")}`}>
                      {c.legs.map((l, n) => (
                        <li key={n} className={`of-leg ${placeClass(l.place)}`} style={{ flexGrow: l.nights }}>
                          <span>{l.nights}N</span> {l.place}
                        </li>
                      ))}
                    </ol>
                    <p className="of-ticket__resorts">{c.resorts.join(" · ")}</p>
                  </div>

                  <div className="of-ticket__stub">
                    <p className="of-ticket__price">
                      <span>From</span>
                      <strong>{c.price}</strong>
                      <small>
                        {meta.priceUnit}
                        {meta.indicative ? ", indicative" : ""}
                      </small>
                    </p>
                    <Link href="/#book" className="btn btn--gold of-ticket__cta">
                      Enquire
                    </Link>
                  </div>
                </article>
              </li>
            ))}

            <li className="of-item">
              <div className="of-own">
                <div>
                  <h2 className="of-ticket__title">Want a different split of nights?</h2>
                  <p className="of-ticket__text">More nights in one place, a honeymoon villa or a family room. Tell us your dates and we will plan it. {meta.driveNote}</p>
                </div>
                <Link href="/#book" className="btn btn--gold">
                  Plan my journey
                </Link>
              </div>
            </li>
          </ul>
        )}
      </div>
    </>
  );
}
