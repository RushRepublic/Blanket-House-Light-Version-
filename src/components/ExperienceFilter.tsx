"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Dropdown from "./Dropdown";

export type ExperienceCard = {
  id: string;
  title: string;
  text: string;
  theme: string; // theme title, e.g. "Nature & wildlife"
  themeSlug: string;
  property: string; // property key: days | riverside | munnar
  propertyShort: string; // e.g. "Blanket Riverside, Munnar"
  image: StaticImageData;
  alt: string;
  focus?: string;
};

// One heading + browser title per filter, so each URL (/experiences, /experiences/nature-wildlife ...) reads right.
export type FilterHeading = { h1: string; title: string };

const BASE = "/experiences";
const urlFor = (slug: string) => (slug === "all" ? BASE : `${BASE}/${slug}`);

export default function ExperienceFilter({
  cards,
  initialTheme,
  headings,
}: {
  cards: ExperienceCard[];
  initialTheme: string;
  headings: Record<string, FilterHeading>;
}) {
  const [theme, setTheme] = useState(initialTheme);
  const [property, setProperty] = useState("all");
  const [activity, setActivity] = useState("all");

  const themes = useMemo(() => {
    const map = new Map<string, { title: string; count: number }>();
    for (const c of cards) {
      const t = map.get(c.themeSlug);
      map.set(c.themeSlug, { title: c.theme, count: (t?.count ?? 0) + 1 });
    }
    return [...map.entries()].map(([slug, v]) => ({ slug, ...v }));
  }, [cards]);

  const properties = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of cards) map.set(c.property, c.propertyShort);
    return [...map.entries()].map(([key, label]) => ({ key, label }));
  }, [cards]);

  // Back / forward buttons: read the theme from the address bar.
  useEffect(() => {
    const onPop = () => {
      const slug = window.location.pathname.replace(/\/+$/, "").split("/")[2] ?? "all";
      setTheme(headings[slug] ? slug : "all");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [headings]);

  const choose = (slug: string) => {
    setTheme(slug);
    window.history.pushState(null, "", urlFor(slug));
    document.title = headings[slug]?.title ?? document.title;
  };

  // Cards that match the theme and resort. The activity chips are built from these, so they only offer what exists.
  const pool = cards.filter((c) => (theme === "all" || c.themeSlug === theme) && (property === "all" || c.property === property));
  const activities = useMemo(() => {
    const map = new Map<string, number>();
    for (const c of pool) map.set(c.title, (map.get(c.title) ?? 0) + 1);
    return [...map.entries()].map(([name, count]) => ({ name, count }));
  }, [pool]);
  // If the chosen activity isn't available under the new theme/resort, fall back to "all".
  const activeActivity = activities.some((a) => a.name === activity) ? activity : "all";
  const shown = activeActivity === "all" ? pool : pool.filter((c) => c.title === activeActivity);
  const filtered = theme !== "all" || property !== "all" || activeActivity !== "all";
  const head = headings[theme] ?? headings.all;

  return (
    <>
      <div className="wrap xf__head">
        <nav aria-label="Breadcrumb" className="xp__crumbs">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          {theme === "all" ? (
            <span>Experiences</span>
          ) : (
            <>
              <Link href={BASE} onClick={(e) => { e.preventDefault(); choose("all"); }}>Experiences</Link> <span aria-hidden="true">/</span>{" "}
              <span>{themes.find((t) => t.slug === theme)?.title}</span>
            </>
          )}
        </nav>
        <h1 className="season-modal__title">{head.h1}</h1>
      </div>

      <div className="wrap xf__body">
        <div className="xf__bar">
          <div className="xf__tabs" role="tablist" aria-label="Filter by experience type">
            <button type="button" role="tab" aria-selected={theme === "all"} className="xf__tab" data-active={theme === "all"} onClick={() => choose("all")}>
              All experiences ({cards.length})
            </button>
            {themes.map((t) => (
              <button key={t.slug} type="button" role="tab" aria-selected={theme === t.slug} className="xf__tab" data-active={theme === t.slug} onClick={() => choose(t.slug)}>
                {t.title} ({t.count})
              </button>
            ))}
          </div>
          <div className="xf__selects">
          <Dropdown
            label="Filter by resort"
            value={property}
            onChange={setProperty}
            options={[{ value: "all", label: "All resorts" }, ...properties.map((p) => ({ value: p.key, label: p.label }))]}
          />
          {activities.length > 1 && (
            <Dropdown
              label="Filter by activity"
              value={activeActivity}
              onChange={setActivity}
              options={[{ value: "all", label: "All activities" }, ...activities.map((x) => ({ value: x.name, label: x.count > 1 ? `${x.name} (${x.count})` : x.name }))]}
            />
          )}
          </div>
        </div>

        <div className="xf__status" aria-live="polite">
          <span>
            Showing {shown.length} of {cards.length} experiences
          </span>
          {filtered && (
            <button type="button" className="xf__reset" onClick={() => { choose("all"); setProperty("all"); setActivity("all"); }}>
              Reset filters
            </button>
          )}
        </div>

        {shown.length === 0 ? (
          <p className="xf__empty">No experiences match these filters. Try another resort or reset the filters.</p>
        ) : (
          <ul className="xf__grid">
            {shown.map((c, i) => (
              <li key={c.id} className="xf-card">
                <article className="xf-card__link">
                  <span className="story-card__frame xf-card__frame">
                    <Image src={c.image} alt={c.alt} fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 34vw" quality={80} placeholder="blur" priority={i < 3} style={c.focus ? { objectPosition: c.focus } : undefined} />
                    <span className="xf-card__chip">{c.theme}</span>
                    <span className="xf-card__prop">
                      <i aria-hidden="true" />
                      {c.propertyShort}
                    </span>
                  </span>
                  <span className="xf-card__body">
                    <h2 className="xf-card__title">{c.title}</h2>
                    <p className="xf-card__text">{c.text}</p>
                  </span>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
