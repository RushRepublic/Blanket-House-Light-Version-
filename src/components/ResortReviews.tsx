"use client";

import { useState } from "react";
import ReviewsCarousel from "./ReviewsCarousel";
import type { ResortReviews as Resort } from "@/content/tripadvisor";

const isReal = (v: string) => !v.trim().startsWith("[");

export default function ResortReviews({ resorts }: { resorts: Resort[] }) {
  const [slug, setSlug] = useState(resorts[0].slug);
  const resort = resorts.find((r) => r.slug === slug) ?? resorts[0];

  return (
    <div className="ta">
      <div className="ta__tabs" role="tablist" aria-label="Choose a resort">
        {resorts.map((r) => (
          <button
            key={r.slug}
            type="button"
            role="tab"
            aria-selected={r.slug === slug}
            className={`ta__tab ${r.slug === slug ? "is-active" : ""}`}
            onClick={() => setSlug(r.slug)}
          >
            {r.short}
            <small>{r.location}</small>
          </button>
        ))}
      </div>

      <div className="ta__summary">
        <span className="ta__logo" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="7" cy="13" r="3.2" /><circle cx="17" cy="13" r="3.2" /><path d="M2 10.5C4 8 8 6.5 12 6.5s8 1.5 10 4M12 6.5V4.5" /></svg>
        </span>
        <span className="ta__score">{resort.rating}</span>
        <span className="ta__of">/ 5 on TripAdvisor</span>
        <span className="ta__count">{resort.count} reviews</span>
        {isReal(resort.listingUrl) ? (
          <a className="text-link" href={resort.listingUrl} target="_blank" rel="noopener noreferrer">Read all on TripAdvisor</a>
        ) : (
          <span className="ta__link-placeholder">Read all on TripAdvisor</span>
        )}
      </div>

      <ReviewsCarousel key={resort.slug} reviews={resort.reviews} />
    </div>
  );
}
