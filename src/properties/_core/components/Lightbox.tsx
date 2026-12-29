"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import type { Img } from "../types";

/**
 * Full-screen photo viewer: arrows, Esc and a click outside to browse or close.
 * Used by the gallery wall and the room thumbnails. `at` is the open photo's index.
 */
export default function Lightbox({ images, at, onChange }: { images: Img[]; at: number | null; onChange: (n: number | null) => void }) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const count = images.length;
  const step = useCallback((d: number) => onChange(at === null ? null : (at + d + count) % count), [at, count, onChange]);

  useEffect(() => {
    if (at === null) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [at, step, onChange]);

  const current = at === null ? null : images[at];
  if (!current) return null;
  return (
    <div className="pp-lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => onChange(null)}>
      <button ref={closeBtn} type="button" className="pp-lightbox__close" aria-label="Close" onClick={() => onChange(null)}>×</button>
      {count > 1 && <button type="button" className="pp-lightbox__nav pp-lightbox__nav--prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>}
      <figure onClick={(e) => e.stopPropagation()}>
        <Image src={current.src} alt={current.alt} sizes="100vw" placeholder="blur" priority />
        <figcaption>{current.alt}</figcaption>
      </figure>
      {count > 1 && <button type="button" className="pp-lightbox__nav pp-lightbox__nav--next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>}
    </div>
  );
}
