"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Dropdown from "./Dropdown";
import OffersList from "@/properties/_core/components/OffersList";
import type { Offer } from "@/properties/_core/types";

export type OfferCard = {
  id: string;
  offer: Offer;
  resort: string; // e.g. "Blanket Hotel & Spa"
  place: string; // Munnar | Thekkady
  contactHref: string;
  tags: string[]; // journey (= every package) | family | honeymoon
};

export type OfferTab = { slug: string; path: string; label: string; tag: string };
export type OfferHeading = { h1: string; title: string };
export type HeroImage = { image: StaticImageData; alt: string };

const BASE = "/offers";

export default function OfferFilter({
  cards,
  tabs,
  initialTab,
  headings,
  intro,
  heroes,
}: {
  cards: OfferCard[];
  tabs: OfferTab[];
  initialTab: string;
  headings: Record<string, OfferHeading>;
  intro: Record<string, string>;
  heroes: Record<string, HeroImage>;
}) {
  const [tab, setTab] = useState(initialTab);
  const [resort, setResort] = useState("all");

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

  const resorts = useMemo(() => [...new Set(cards.map((c) => c.resort))], [cards]);

  const activeTag = tabs.find((t) => t.slug === tab)?.tag;
  const shown = cards.filter(
    (c) => (!activeTag || c.tags.includes(activeTag)) && (resort === "all" || c.resort === resort),
  );
  const filtered = tab !== "all" || resort !== "all";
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
            <button type="button" className="xf__reset" onClick={() => { choose("all"); setResort("all"); }}>
              Reset filters
            </button>
          )}
        </div>

        {shown.length === 0 ? (
          <p className="xf__empty">No packages match these filters. Try another resort, or reset the filters.</p>
        ) : (
          <>
            <OffersList bare items={shown.map((c) => ({ offer: c.offer, contactHref: c.contactHref, resort: c.resort, place: c.place }))} />
          <ul className="of-list">
            <li className="of-item">
              <div className="of-own">
                <div>
                  <h2 className="of-ticket__title">Looking for something different?</h2>
                  <p className="of-ticket__text">More nights, a celebration, a family room or a stay across two resorts. Tell us your dates and we will plan it around you.</p>
                </div>
                <Link href="/#book" className="btn btn--gold">
                  Plan my stay
                </Link>
              </div>
            </li>
          </ul>
          </>
        )}
      </div>
    </>
  );
}
