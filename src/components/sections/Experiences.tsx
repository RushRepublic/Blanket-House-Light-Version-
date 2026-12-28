"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { experiences } from "@/content/site";

function Card({ e, i, clone }: { e: (typeof experiences)[number]; i: number; clone?: boolean }) {
  return (
    <li
      className="exp-card"
      style={{ "--focus": e.focus } as React.CSSProperties}
      data-clone={clone ? "true" : undefined}
      aria-hidden={clone ? true : undefined}
    >
      <a href={e.slug ? `/experiences/${e.slug}` : "/experiences"} className="exp-card__link" tabIndex={clone ? -1 : undefined}>
        {/* The photo keeps the open card's width; the card only reveals more of it, so it never rescales. */}
        <span className="exp-card__img">
          <Image src={e.image} alt={e.alt} fill placeholder="blur" sizes="(max-width: 900px) 74vw, 640px" />
        </span>
        <span className="exp-card__shade" aria-hidden="true" />
        <div className="exp-card__copy">
          <span className="exp-card__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="exp-card__title">{e.title}</h3>
          <div className="exp-card__more">
            <div className="exp-card__more-inner">
              <span className="exp-card__text">{e.text}</span>
              <span className="exp-card__tags">{e.tags.slice(0, 5).join(" · ")}</span>
            </div>
          </div>
        </div>
      </a>
    </li>
  );
}

// Row of tall photo cards rising from the bottom edge, under a centred heading on a solid ground.
export default function Experiences() {
  const listRef = useRef<HTMLUListElement>(null);

  // On the mobile swipeable row, a leading/trailing clone of the last/first card lets the
  // carousel appear to loop: once a swipe lands on a clone, we silently jump to the real card
  // it mirrors. The clones are display:none above 900px, so desktop's hover layout is unaffected.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mql = window.matchMedia("(max-width: 900px)");
    let settleTimer: ReturnType<typeof setTimeout>;

    const jumpTo = (index: number) => {
      const card = list.children[index] as HTMLElement | undefined;
      // Move only the carousel sideways. (scrollIntoView would also scroll the whole page down to it.)
      if (card) {
        const inset = parseFloat(getComputedStyle(list).scrollPaddingLeft) || 0;
        list.scrollLeft += card.getBoundingClientRect().left - list.getBoundingClientRect().left - inset;
      }
    };

    const onScroll = () => {
      if (!mql.matches) return;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        const atStart = list.scrollLeft <= 4;
        const atEnd = list.scrollWidth - list.clientWidth - list.scrollLeft <= 4;
        if (atStart) jumpTo(experiences.length);
        else if (atEnd) jumpTo(1);
      }, 120);
    };

    const init = () => {
      if (mql.matches) jumpTo(1);
    };

    init();
    mql.addEventListener("change", init);
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(settleTimer);
      mql.removeEventListener("change", init);
      list.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="experiences" className="exp dark" aria-labelledby="exp-title">
      {/* Colour wash and film grain over the solid ground */}
      <div className="exp__veil" aria-hidden="true" />
      <div className="exp__grain" aria-hidden="true" />

      <div className="wrap exp__inner">
        <header className="exp__head">
          <p className="eyebrow eyebrow--gold">Experiences</p>
          <h2 id="exp-title" className="exp__title">
            From dawn to dusk <em>at Blanket</em>
          </h2>
          <p className="exp__lede">
            Spend your hours exploring soil, spice, forest, and open sky.
          </p>
          <Link href="/experiences" className="text-link text-link--light">
            View all experiences
          </Link>
        </header>

        <ul className="exp__cards" ref={listRef}>
          <Card e={experiences[experiences.length - 1]} i={experiences.length - 1} clone />
          {experiences.map((e, i) => (
            <Card key={e.title} e={e} i={i} />
          ))}
          <Card e={experiences[0]} i={0} clone />
        </ul>
      </div>
    </section>
  );
}
