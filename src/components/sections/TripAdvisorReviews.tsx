import { MANUAL_AS_OF, getTripAdvisorCards, type TaCard } from "@/lib/tripadvisor";

// Three cards, one per resort: the overall TripAdvisor rating on top, the best review below.
// Shows live TripAdvisor data once the API key is set, and the typed-in ratings until then (see src/lib/tripadvisor.ts).

const STAR = "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8L12 2.5z";

function Stars({ rating, id }: { rating: number; id: string }) {
  const clip = `tac-clip-${id}`;
  const stars = [0, 1, 2, 3, 4];
  return (
    <svg className="tac__stars" viewBox="0 0 120 24" role="img" aria-label={`Rated ${rating} out of 5`}>
      <defs>
        <clipPath id={clip}>
          <rect x="0" y="0" width={(Math.min(5, Math.max(0, rating)) / 5) * 120} height="24" />
        </clipPath>
      </defs>
      <g className="tac__stars-bg">{stars.map((i) => <path key={i} d={STAR} transform={`translate(${i * 24} 0)`} />)}</g>
      <g className="tac__stars-fg" clipPath={`url(#${clip})`}>{stars.map((i) => <path key={i} d={STAR} transform={`translate(${i * 24} 0)`} />)}</g>
    </svg>
  );
}

const month = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("en-GB", { month: "long", year: "numeric" }) : "");

function Card({ c }: { c: TaCard }) {
  const r = c.review;
  return (
    <li className="tac__card" data-fade>
      <p className="tac__where">{c.location}</p>
      <h3 className="tac__name">{c.name}</h3>

      <div className="tac__rating">
        <strong className="tac__score">{c.rating.toFixed(1)}</strong>
        <div>
          <Stars rating={c.rating} id={c.slug} />
          {c.count !== null && <span className="tac__count">{c.count.toLocaleString("en-IN")} reviews on TripAdvisor</span>}
        </div>
      </div>

      {r ? (
        <figure className="tac__review">
          <p className="tac__lead">{r.title || "A guest review"}</p>
          <blockquote className="tac__quote">{r.text}</blockquote>
          <figcaption className="tac__by">
            <Stars rating={r.rating} id={`${c.slug}-r`} />
            <span>{[r.by, month(r.date)].filter(Boolean).join(" · ")}</span>
          </figcaption>
        </figure>
      ) : (
        <p className="tac__quote tac__quote--none">{c.rating >= 4.5 ? "Rated Excellent by travellers on TripAdvisor." : "Read what travellers say about their stay on TripAdvisor."}</p>
      )}

      {c.url && (
        <a className="tac__link" href={c.url} target="_blank" rel="noopener noreferrer">
          Read all reviews on TripAdvisor
        </a>
      )}
    </li>
  );
}

export default async function TripAdvisorReviews() {
  const cards = await getTripAdvisorCards();
  if (cards.length === 0) return null;
  const manual = cards.some((c) => c.source === "manual");
  return (
    <section id="tripadvisor" className="tac" aria-labelledby="tac-title">
      <div className="wrap">
        <header className="tac__head">
          <p className="eyebrow eyebrow--gold">TripAdvisor</p>
          <h2 id="tac-title" className="h2 tac__title">Loved by our guests</h2>
          <p className="tac__lede">What travellers say about each Blanket stay, straight from TripAdvisor.</p>
        </header>
        <ul className="tac__grid" style={{ "--n": cards.length } as React.CSSProperties}>{cards.map((c) => <Card key={c.slug} c={c} />)}</ul>
        <p className="tac__attrib">{manual ? `Ratings from TripAdvisor, as of ${MANUAL_AS_OF}.` : "Ratings and reviews are from TripAdvisor and refresh weekly."}</p>
      </div>
    </section>
  );
}
