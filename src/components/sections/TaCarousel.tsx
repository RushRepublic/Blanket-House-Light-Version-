"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// The three TripAdvisor cards. On desktop they sit in a row; on phones and tablets they become a swipeable
// carousel (the CSS does that), and these dots show which card is in view and let people jump to one.
export default function TaCarousel({ count, children }: { count: number; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.children[0] as HTMLElement | undefined;
      if (!card) return;
      const gap = parseFloat(getComputedStyle(el).columnGap || "0");
      const step = card.offsetWidth + gap;
      // On wider screens the row cannot scroll far enough to line up the last card, so the end counts as the last dot.
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
      setActive(atEnd ? count - 1 : Math.max(0, Math.min(count - 1, Math.round(el.scrollLeft / step))));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [count]);

  const go = (i: number) => {
    const el = list.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0");
    el.scrollTo({ left: i * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <>
      <ul className="tac__grid" ref={list} style={{ "--n": count } as React.CSSProperties}>{children}</ul>
      {count > 1 && (
        <div className="tac__dots" role="group" aria-label="Choose a resort">
          {Array.from({ length: count }, (_, i) => (
            <button key={i} type="button" className={i === active ? "is-active" : ""} aria-label={`Show resort ${i + 1} of ${count}`} aria-current={i === active} onClick={() => go(i)} />
          ))}
        </div>
      )}
    </>
  );
}
