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
  nights: number;
  route: string; // e.g. "2N Munnar → 1N Thekkady"
  resorts: string[]; // short resort names, e.g. "Riverside"
  image: StaticImageData;
  alt: string;
  price: string; // formatted, e.g. "₹36,000"
};

export type OfferTab = { slug: string; path: string; label: string; tag: string };
export type OfferHeading = { h1: string; title: string };

type Meta = { notice: string | null; priceUnit: string; indicative: boolean; driveNote: string };

const BASE = "/offers";
const nightsLabel = (n: number) => `${n} night${n > 1 ? "s" : ""}`;

export default function OfferFilter({
  cards,
  tabs,
  initialTab,
  headings,
  intro,
  meta,
}: {
  cards: OfferCard[];
  tabs: OfferTab[];
  initialTab: string;
  headings: Record<string, OfferHeading>;
  intro: Record<string, string>;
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
      <div className="wrap xf__head jv-head">
        <nav className="xp__crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          {tab === "all" ? (
            <span>Offers</span>
          ) : (
            <>
              <Link href={BASE} onClick={(e) => { e.preventDefault(); choose("all"); }}>Offers</Link> <span aria-hidden="true">/</span> <span>{current?.label}</span>
            </>
          )}
        </nav>
        <h1 className="season-modal__title">{head.h1}</h1>
        <div className="jv-head__side">
          <p className="season-modal__intro">{intro[tab] ?? intro.all}</p>
          {meta.notice && (
            <p className="jv-note" role="note">
              {meta.notice}
            </p>
          )}
        </div>
      </div>

      <div className="wrap xf__body">
        <div className="xf__bar">
          <div className="xf__tabs" role="tablist" aria-label="Filter by package type">
            <button type="button" role="tab" aria-selected={tab === "all"} className="xf__tab" data-active={tab === "all"} onClick={() => choose("all")}>
              All offers ({count("all")})
            </button>
            {tabs.map((t) => (
              <button key={t.slug} type="button" role="tab" aria-selected={tab === t.slug} className="xf__tab" data-active={tab === t.slug} onClick={() => choose(t.slug)}>
                {t.label} ({count(t.slug)})
              </button>
            ))}
          </div>
          <div className="xf__selects">
            <Dropdown label="Filter by resort" value={resort} onChange={setResort} options={[{ value: "all", label: "All resorts" }, ...resorts.map((r) => ({ value: r, label: r }))]} />
            <Dropdown label="Filter by length of stay" value={nights} onChange={setNights} options={[{ value: "all", label: "Any length" }, ...lengths.map((n) => ({ value: String(n), label: nightsLabel(n) }))]} />
          </div>
        </div>

        <div className="xf__status" aria-live="polite">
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
          <ul className="xf__grid">
            {shown.map((c, i) => (
              <li key={c.id} className="xf-card">
                <article className="xf-card__link">
                  <span className="story-card__frame xf-card__frame">
                    <Image src={c.image} alt={c.alt} fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 34vw" quality={80} placeholder="blur" priority={i < 3} />
                    <span className="xf-card__chip">{nightsLabel(c.nights)}</span>
                    <span className="xf-card__prop">
                      <i aria-hidden="true" />
                      {c.route}
                    </span>
                  </span>
                  <span className="xf-card__body">
                    <h2 className="xf-card__title">{c.name}</h2>
                    <p className="xf-card__text">{c.tagline}</p>
                    <p className="jv-resorts">{c.resorts.join(" · ")}</p>
                    <span className="jv-foot">
                      <span className="jv-price">
                        From <strong>{c.price}</strong>
                        <small>
                          {meta.priceUnit}
                          {meta.indicative ? ", indicative" : ""}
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
              <h2 className="xf-card__title">Your own mix</h2>
              <p className="jv-own__text">More nights in one place, a honeymoon villa or a family room. Tell us your dates and we will plan it.</p>
              <p className="jv-own__note">{meta.driveNote}</p>
              <Link href="/#book" className="btn btn--gold">
                Plan my journey
              </Link>
            </li>
          </ul>
        )}
      </div>
    </>
  );
}
