"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Lightbox from "./Lightbox";
import type { GalleryContent } from "../types";

// Filter chips + a photo wall; tapping a photo opens it full screen, with arrows and Esc to browse.
export default function Gallery({ categories, items }: Pick<GalleryContent, "categories" | "items">) {
  const [category, setCategory] = useState<string>("All");
  const [openAt, setOpenAt] = useState<number | null>(null);
  const shown = category === "All" ? items : items.filter((i) => i.category === category);
  const images = useMemo(() => shown.map((i) => i.image), [shown]);

  return (
    <>
      <div className="pp-filter" role="group" aria-label="Filter photos">
        {["All", ...categories].map((c) => (
          <button key={c} type="button" className={c === category ? "is-active" : ""} aria-pressed={c === category} onClick={() => { setCategory(c); setOpenAt(null); }}>
            {c}
          </button>
        ))}
      </div>

      <ul className="pp-wall">
        {shown.map((it, n) => (
          <li key={it.image.alt + n}>
            <button type="button" onClick={() => setOpenAt(n)} aria-label={`Open photo: ${it.image.alt}`}>
              <Image src={it.image.src} alt={it.image.alt} sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw" placeholder="blur" />
            </button>
          </li>
        ))}
      </ul>

      <Lightbox images={images} at={openAt} onChange={setOpenAt} />
    </>
  );
}
