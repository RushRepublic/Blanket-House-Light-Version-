"use client";

import { useState } from "react";

// A YouTube video that loads only when played: until then it is just the thumbnail and a play button,
// so the page stays fast and YouTube sets nothing until the guest chooses to watch.
export default function VideoReview({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="pp-video">
      <div className="pp-video__frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="pp-video__play" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="pp-video__icon" aria-hidden="true" />
          </button>
        )}
      </div>
      <figcaption>{title}</figcaption>
    </figure>
  );
}
