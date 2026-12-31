import { CtaBand } from "../components/Blocks";
import VideoReview from "../components/VideoReview";
import { propertyPath } from "../paths";
import type { Property } from "../types";

export default function ReviewsPage({ property }: { property: Property }) {
  const c = property.content.reviews;
  if (!c) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  return (
    <>
      <h1 className="pp-sr-only">{c.banner.title}</h1>
      <section className="pp-intro pp-intro--first" data-pp-no-hero>
        <div className="wrap" data-fade>
          <p className="eyebrow eyebrow--gold">{c.banner.eyebrow}</p>
          <p className="pp-intro__text">{c.intro}</p>
        </div>
      </section>
      <section className="pp-group" aria-label="Guest video reviews">
        <div className="wrap">
          <ul className="pp-reviews">
            {c.videos.map((v) => (
              <li key={v.id} data-fade>
                <VideoReview id={v.id} title={v.title} />
              </li>
            ))}
          </ul>
          {c.links && (
            <p className="pp-reviews__links">
              {c.links.map((l) => (
                <a key={l.href} href={l.href} className="btn pp-btn-line" target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
              ))}
            </p>
          )}
        </div>
      </section>
      <CtaBand title="Be our next guest" body="Book direct for the best available rate, or ask us anything first." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
