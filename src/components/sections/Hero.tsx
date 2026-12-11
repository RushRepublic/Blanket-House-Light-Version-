"use client";

import { useRef } from "react";
import BookingBar from "../BookingBar";
import HeroVideo, { type VimeoPlayer } from "../HeroVideo";
import HeroMuteButton from "../HeroMuteButton";

export default function Hero() {
  const player = useRef<VimeoPlayer | null>(null);

  return (
    <>
      <section id="top" className="hero" aria-label="Blanket Hotels & Resorts">
        <HeroVideo playerRef={player} />
        <div className="hero__shade" aria-hidden="true" />

        <div className="hero__content wrap">
          <p className="eyebrow eyebrow--gold hero__eyebrow">Munnar &amp; Thekkady, Kerala</p>
          <h1 className="hero__title">
            <span className="hero__line">
              <span>Luxury Nature</span>
            </span>
            <span className="hero__line">
              <span>Resorts in Kerala</span>
            </span>
          </h1>
          <div className="hero__foot">
            <p className="hero__lede">
              Three boutique resorts across Munnar and Thekkady, set among tea plantations, rainforest and riverside —
              with guided nature experiences, Ayurveda and spa, and Kerala cuisine.
            </p>
            <div className="hero__ctas">
              <a href="#intro" className="text-link text-link--light">Explore our resorts</a>
              <a href="#stays" className="text-link text-link--light">View all locations</a>
            </div>
          </div>
        </div>

        <span className="hero__scroll" aria-hidden="true">
          <span>Scroll down</span>
          <i />
        </span>
      </section>

      <section className="hero-booking" aria-label="Check availability">
        <div className="hero-booking__inner wrap">
          <BookingBar />
        </div>
      </section>

      {/* Rendered outside the hero section on purpose: it has overflow:hidden, which (since the
          section itself isn't a transform/filter containing block) still clips a position:fixed
          descendant's hit-testing even though it's positioned relative to the viewport — that was
          silently breaking clicks on the mute button. */}
      <HeroMuteButton player={player} />
    </>
  );
}
