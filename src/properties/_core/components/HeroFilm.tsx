"use client";

import { useEffect, useRef } from "react";
import HeroMuteButton from "@/components/HeroMuteButton";
import type { VimeoPlayer } from "@/components/HeroVideo";

type VimeoGlobal = { Player: new (el: HTMLIFrameElement) => VimeoPlayer };

// The film on a resort's front page: a Vimeo background video (no title, controls or overlay) plus
// the same mute / unmute button as the main site's hero. `id` is the section the button watches,
// so it hides (and re-mutes the film) once the banner scrolls out of view.
export default function HeroFilm({ videoId, title, sectionId }: { videoId: string; title: string; sectionId: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const player = useRef<VimeoPlayer | null>(null);

  useEffect(() => {
    let cancelled = false;
    const init = () => {
      if (cancelled || !frame.current) return;
      const Vimeo = (window as unknown as { Vimeo?: VimeoGlobal }).Vimeo;
      if (Vimeo) player.current = new Vimeo.Player(frame.current);
    };
    if ((window as unknown as { Vimeo?: VimeoGlobal }).Vimeo) {
      init();
    } else {
      const script = document.createElement("script");
      script.src = "https://player.vimeo.com/api/player.js";
      script.onload = init;
      document.body.appendChild(script);
    }
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <iframe
        ref={frame}
        className="pp-banner__film"
        src={`https://player.vimeo.com/video/${videoId}?background=1&autoplay=1&loop=1&muted=1&autopause=0&app_id=122963`}
        title={title}
        aria-hidden="true"
        tabIndex={-1}
        allow="autoplay; fullscreen"
      />
      <HeroMuteButton player={player} targetId={sectionId} />
    </>
  );
}
