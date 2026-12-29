"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { propertyPath } from "../paths";
import type { ActivityGroup, Property } from "../types";

type P = Pick<Property, "slug" | "shortName" | "place">;

/**
 * The resort Activities page, laid out like the brand-wide Experiences page: breadcrumb, big
 * heading, filter tabs, a count line and a grid of photo cards. Filtering happens in the page.
 */
export default function ActivityBrowser({ property, groups, intro }: { property: P; groups: ActivityGroup[]; intro: string }) {
  const [group, setGroup] = useState("all");
  const cards = groups.flatMap((g) => g.items.map((item) => ({ group: g.title, item })));
  const shown = group === "all" ? cards : cards.filter((c) => c.group === group);

  return (
    <div className="xp xf">
      <div className="wrap xf__head">
        <nav aria-label="Breadcrumb" className="xp__crumbs">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href={propertyPath(property)}>{property.shortName}</Link> <span aria-hidden="true">/</span> <span>Activities</span>
        </nav>
        <h1 className="season-modal__title">Activities from morning to night</h1>
        <p className="pp-xp-intro">{intro}</p>
      </div>

      <div className="wrap xf__body">
        <div className="xf__bar">
          <div className="xf__tabs" role="tablist" aria-label="Filter by activity type">
            <button type="button" role="tab" aria-selected={group === "all"} className="xf__tab" data-active={group === "all"} onClick={() => setGroup("all")}>
              All activities ({cards.length})
            </button>
            {groups.map((g) => (
              <button key={g.title} type="button" role="tab" aria-selected={group === g.title} className="xf__tab" data-active={group === g.title} onClick={() => setGroup(g.title)}>
                {g.title} ({g.items.length})
              </button>
            ))}
          </div>
        </div>

        <div className="xf__status" aria-live="polite">
          <span>Showing {shown.length} of {cards.length} activities</span>
          {group !== "all" && (
            <button type="button" className="xf__reset" onClick={() => setGroup("all")}>Reset filters</button>
          )}
        </div>

        <ul className="xf__grid">
          {shown.map(({ group: g, item }, i) => (
            <li key={`${g}-${item.name}`} className="xf-card">
              <article className="xf-card__link">
                <span className="story-card__frame xf-card__frame">
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 34vw" quality={80} placeholder="blur" priority={i < 3} style={item.image.focus ? { objectPosition: item.image.focus } : undefined} />
                  <span className="xf-card__chip">{g}</span>
                  <span className="xf-card__prop">
                    <i aria-hidden="true" />
                    {property.shortName}, {property.place}
                  </span>
                </span>
                <span className="xf-card__body">
                  <h2 className="xf-card__title">{item.name}</h2>
                  {item.note && <p className="xf-card__text">{item.note}</p>}
                </span>
              </article>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}
