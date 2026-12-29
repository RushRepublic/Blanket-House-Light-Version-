"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Lightbox from "./Lightbox";
import type { GalleryContent, Img } from "../types";

// Filter chips + a masonry photo wall; tapping a photo opens it full screen, with arrows and Esc to browse.
// The wall shows a page of photos at a time so it stays short on phones; "Show more" adds the next page.
const PAGE = 24;

/** Number of masonry columns for the current screen width: 2 on phones and tablets, 3 on desktop. */
function useColumnCount() {
  return useSyncExternalStore(
    (notify) => {
      const mql = window.matchMedia("(max-width: 1100px)");
      mql.addEventListener("change", notify);
      return () => mql.removeEventListener("change", notify);
    },
    () => (window.matchMedia("(max-width: 1100px)").matches ? 2 : 3),
    () => 3,
  );
}

/**
 * Masonry layout: each photo goes into the currently shortest column, so columns stay level and
 * the reading order runs across. Adding photos only appends to the column ends, nothing jumps.
 */
function masonry(images: Img[], count: number) {
  const cols: { img: Img; n: number }[][] = Array.from({ length: count }, () => []);
  const heights = new Array<number>(count).fill(0);
  images.forEach((img, n) => {
    const shortest = heights.indexOf(Math.min(...heights));
    cols[shortest].push({ img, n });
    heights[shortest] += img.src.height / img.src.width;
  });
  return cols;
}

export default function Gallery({ categories, items }: Pick<GalleryContent, "categories" | "items">) {
  const [category, setCategory] = useState<string>("All");
  const [openAt, setOpenAt] = useState<number | null>(null);
  const [visible, setVisible] = useState(PAGE);
  const columnCount = useColumnCount();
  const shown = category === "All" ? items : items.filter((i) => i.category === category);
  const images = useMemo(() => shown.map((i) => i.image), [shown]);
  const columns = useMemo(() => masonry(images.slice(0, visible), columnCount), [images, visible, columnCount]);

  return (
    <>
      <div className="pp-filter" role="group" aria-label="Filter photos">
        {["All", ...categories].map((c) => (
          <button key={c} type="button" className={c === category ? "is-active" : ""} aria-pressed={c === category} onClick={() => { setCategory(c); setOpenAt(null); setVisible(PAGE); }}>
            {c}
          </button>
        ))}
      </div>

      <div className="pp-wall" style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}>
        {columns.map((col, c) => (
          <ul key={c} className="pp-wall__col">
            {col.map(({ img, n }) => (
              <li key={img.alt + n}>
                <button type="button" onClick={() => setOpenAt(n)} aria-label={`Open photo: ${img.alt}`}>
                  <Image src={img.src} alt={img.alt} sizes="(max-width: 640px) 50vw, (max-width: 1100px) 50vw, 33vw" placeholder="blur" />
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>

      {visible < shown.length && (
        <div className="pp-more">
          <p>Showing {visible} of {shown.length} photos</p>
          <button type="button" className="btn btn--gold" onClick={() => setVisible((v) => v + PAGE)}>Show more photos</button>
        </div>
      )}

      <Lightbox images={images} at={openAt} onChange={setOpenAt} />
    </>
  );
}
