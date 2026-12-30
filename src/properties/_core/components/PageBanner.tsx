import Image from "next/image";
import type { ReactNode } from "react";
import type { Banner } from "../types";
import HeroFilm from "./HeroFilm";

// The photo at the top of every resort page. `tall` is the full-screen version used on the resort's front page,
// and the only one that carries text over the photo.
export default function PageBanner({ banner, tall = false, children }: { banner: Banner; tall?: boolean; children?: ReactNode }) {
  // A resort with a hero film: the film alone fills the screen (no shade, text or buttons). The heading stays for screen readers and search engines.
  if (tall && banner.video) {
    return (
      <section id="pp-film" className="pp-banner pp-banner--tall pp-banner--film" aria-labelledby="pp-title">
        <Image
          src={banner.image.src}
          alt=""
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          style={banner.image.focus ? { objectPosition: banner.image.focus } : undefined}
        />
        <HeroFilm videoId={banner.video} title={banner.image.alt} sectionId="pp-film" />
        <h1 id="pp-title" className="pp-sr-only">{banner.title}</h1>
      </section>
    );
  }

  return (
    <section className={`pp-banner ${tall ? "pp-banner--tall" : ""}`} aria-labelledby="pp-title">
      <Image
        src={banner.image.src}
        alt={banner.image.alt}
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        style={banner.image.focus ? { objectPosition: banner.image.focus } : undefined}
      />
      <div className="pp-banner__shade" aria-hidden="true" />
      {tall ? (
        <div className="wrap pp-banner__content">
          {banner.eyebrow && <p className="eyebrow eyebrow--gold pp-banner__eyebrow">{banner.eyebrow}</p>}
          <h1 id="pp-title" className="pp-banner__title">{banner.title}</h1>
          {banner.lede && <p className="pp-banner__lede">{banner.lede}</p>}
          {children}
        </div>
      ) : (
        // Inner pages show the photo only; the heading stays in the page for screen readers and search engines.
        <h1 id="pp-title" className="pp-sr-only">{banner.title}</h1>
      )}
    </section>
  );
}
