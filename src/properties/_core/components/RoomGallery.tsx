"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "./Lightbox";
import type { Img } from "../types";

/**
 * A room's photos as one gallery: a large photo with a row of thumbnails under it (the first
 * thumbnail is the large photo's own). Clicking a thumbnail swaps the large photo; clicking
 * the large photo opens the full-screen viewer.
 */
export default function RoomGallery({ name, images }: { name: string; images: Img[] }) {
  const [active, setActive] = useState(0);
  const [openAt, setOpenAt] = useState<number | null>(null);
  const current = images[active];
  return (
    <div className="pp-rg">
      <button type="button" className="pp-photo pp-rg__main" onClick={() => setOpenAt(active)} aria-label={`Enlarge photo: ${current.alt}`}>
        {images.map((img, n) => (
          <Image
            key={img.alt}
            src={img.src}
            alt={n === active ? img.alt : ""}
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            placeholder="blur"
            className={n === active ? "is-active" : ""}
            style={img.focus ? { objectPosition: img.focus } : undefined}
          />
        ))}
      </button>
      {images.length > 1 && (
        <ul className="pp-thumbs" aria-label={`Photos of ${name}`}>
          {images.map((img, n) => (
            <li key={img.alt} data-active={n === active}>
              <button type="button" onClick={() => setActive(n)} aria-label={`Show photo: ${img.alt}`} aria-pressed={n === active}>
                <Image src={img.src} alt="" fill sizes="160px" placeholder="blur" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <Lightbox images={images} at={openAt} onChange={(n) => { setOpenAt(n); if (n !== null) setActive(n); }} />
    </div>
  );
}
