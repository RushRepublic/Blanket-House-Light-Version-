"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { journal } from "@/content/site";

// A card in the carousel. Posts written in the Sanity editor have a remote image address and a blur preview;
// the built-in fallback stories use local images.
export type JournalCard = { id: string; category: string; title: string; href: string; thumb: string | StaticImageData; thumbAlt: string; blur?: string };

const fallback: JournalCard[] = journal.map((p) => ({ id: p.title, category: p.category, title: p.title, href: "/blog", thumb: p.thumb, thumbAlt: p.thumbAlt }));

export default function Journal({ posts = [] }: { posts?: JournalCard[] }) {
  const cards = posts.length > 0 ? posts : fallback;
  const categories = Array.from(new Set(cards.map((post) => post.category)));
  const [active, setActive] = useState("All");
  const track = useRef<HTMLUListElement>(null);
  const shown = active === "All" ? cards : cards.filter((post) => post.category === active);

  // Back to the first card whenever the topic changes.
  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
  }, [active]);

  const slide = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".story-card");
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth / 3;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="journal" className="journal dark" aria-labelledby="journal-title">
      <div className="wrap journal__inner">
        <header className="journal__head">
          <p className="eyebrow eyebrow--gold">Journal</p>
          <h2 id="journal-title" className="h2" data-split>
            From the journal
          </h2>
        </header>

        <div className="journal__filters" role="tablist" aria-label="Filter stories by topic">
          <button
            type="button"
            role="tab"
            aria-selected={active === "All"}
            className={`journal__filter ${active === "All" ? "is-active" : ""}`}
            onClick={() => setActive("All")}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={active === c}
              className={`journal__filter ${active === c ? "is-active" : ""}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="journal__carousel" ref={track}>
          {shown.map((post) => (
            <li key={post.id} className="story-card">
              <Link href={post.href}>
                <span className="story-card__frame">
                  <Image src={post.thumb} alt={post.thumbAlt} fill sizes="(max-width: 900px) 74vw, 280px" quality={75} {...(typeof post.thumb === "string" ? (post.blur ? { placeholder: "blur" as const, blurDataURL: post.blur } : {}) : { placeholder: "blur" as const })} />
                </span>
                <span className="story-card__category">{post.category}</span>
                <h3 className="story-card__title">{post.title}</h3>
                <span className="text-link text-link--light">Read more</span>
              </Link>
            </li>
          ))}
        </ul>

        {shown.length > 3 && (
          <div className="journal__nav">
            <button type="button" className="journal__arrow" aria-label="Previous articles" onClick={() => slide(-1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" className="journal__arrow" aria-label="Next articles" onClick={() => slide(1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
