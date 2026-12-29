"use client";

import { useEffect, useRef, useState } from "react";

type Item = { title: string; body: string };

/**
 * "Why choose us" points. Three columns on desktop; on phones a swipeable carousel
 * (one point at a time, snapping into place) with dots underneath.
 */
export default function WhyCarousel({ items }: { items: Item[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const onScroll = () => {
      const card = list.children[0] as HTMLElement | undefined;
      if (!card) return;
      setActive(Math.min(items.length - 1, Math.max(0, Math.round(list.scrollLeft / card.offsetWidth))));
    };
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => list.removeEventListener("scroll", onScroll);
  }, [items.length]);

  const go = (n: number) => {
    const list = listRef.current;
    const card = list?.children[n] as HTMLElement | undefined;
    if (list && card) list.scrollTo({ left: card.offsetLeft - list.offsetLeft, behavior: "smooth" });
  };

  return (
    <>
      <ul className="pp-why__list" ref={listRef} data-fade>
        {items.map((w, n) => (
          <li key={w.title}>
            <span className="pp-why__num" aria-hidden="true">{String(n + 1).padStart(2, "0")}</span>
            <h3 className="pp-why__name">{w.title}</h3>
            <p>{w.body}</p>
          </li>
        ))}
      </ul>
      <div className="pp-why__dots" role="group" aria-label="Choose a point">
        {items.map((w, n) => (
          <button key={w.title} type="button" aria-label={`Show: ${w.title}`} aria-current={n === active} data-active={n === active} onClick={() => go(n)} />
        ))}
      </div>
    </>
  );
}
