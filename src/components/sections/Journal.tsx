"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { journal } from "@/content/site";

const categories = Array.from(new Set(journal.map((post) => post.category)));

export default function Journal() {
  const [active, setActive] = useState("All");
  const track = useRef<HTMLUListElement>(null);
  const shown = active === "All" ? journal : journal.filter((post) => post.category === active);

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
            <li key={post.title} className="story-card">
              <a href="#journal">
                <span className="story-card__frame">
                  <Image src={post.thumb} alt={post.thumbAlt} fill sizes="(max-width: 900px) 74vw, 280px" placeholder="blur" />
                </span>
                <span className="story-card__category">{post.category}</span>
                <h3 className="story-card__title">{post.title}</h3>
                <span className="text-link text-link--light">Read more</span>
              </a>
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
