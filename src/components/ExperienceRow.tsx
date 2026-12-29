"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";

/** One photo card. `href` is optional: without it the card is not a link (it still opens on hover). */
export type ExperienceCard = {
  title: string;
  text: string;
  image: StaticImageData;
  alt: string;
  focus?: string;
  tags: string[];
  href?: string;
};

function Card({ e, i, clone, tagLimit }: { e: ExperienceCard; i: number; clone?: boolean; tagLimit: number }) {
  const body = (
    <>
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
            <span className="exp-card__tags">{e.tags.slice(0, tagLimit).join(" · ")}</span>
          </div>
        </div>
      </div>
    </>
  );
  return (
    <li
      className="exp-card"
      style={{ "--focus": e.focus } as React.CSSProperties}
      data-clone={clone ? "true" : undefined}
      aria-hidden={clone ? true : undefined}
    >
      {e.href ? (
        <a href={e.href} className="exp-card__link" tabIndex={clone ? -1 : undefined}>{body}</a>
      ) : (
        <div className="exp-card__link" tabIndex={clone ? undefined : 0}>{body}</div>
      )}
    </li>
  );
}

/**
 * The hover-to-open row of tall photo cards (desktop) / swipeable looping carousel (phone),
 * under a centred heading. Used by the home page's Experiences section and by the resort
 * Activities pages, so both look and behave identically.
 */
export default function ExperienceRow({
  id,
  eyebrow,
  title,
  lede,
  footer,
  cards,
  tagLimit = 5,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  /** Extra header content under the lede, e.g. a "View all" link. */
  footer?: ReactNode;
  cards: ExperienceCard[];
  tagLimit?: number;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const count = cards.length;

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
        if (atStart) jumpTo(count);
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
  }, [count]);

  return (
    <section id={id} className={"exp dark"} aria-labelledby={`${id}-title`}>
      {/* Colour wash and film grain over the solid ground */}
      <div className="exp__veil" aria-hidden="true" />
      <div className="exp__grain" aria-hidden="true" />

      <div className="wrap exp__inner">
        <header className="exp__head">
          <p className="eyebrow eyebrow--gold">{eyebrow}</p>
          <h2 id={`${id}-title`} className="exp__title">{title}</h2>
          {lede && <p className="exp__lede">{lede}</p>}
          {footer}
        </header>

        <ul className="exp__cards" ref={listRef}>
          <Card e={cards[count - 1]} i={count - 1} clone tagLimit={tagLimit} />
          {cards.map((e, i) => (
            <Card key={e.title} e={e} i={i} tagLimit={tagLimit} />
          ))}
          <Card e={cards[0]} i={0} clone tagLimit={tagLimit} />
        </ul>
      </div>
    </section>
  );
}
