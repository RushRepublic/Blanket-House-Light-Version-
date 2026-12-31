import { CtaBand, Photo } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { PageKey, Property } from "../types";
import { SightBlocks } from "./SightPage";

// A plain text page with a photo banner (yoga, privacy policy): heading, optional photo, then the text.
export default function DocPage({ property, pageKey }: { property: Property; pageKey: Extract<PageKey, "yoga" | "privacy"> }) {
  const c = property.content[pageKey];
  if (!c) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  return (
    <>
      <section className="pp-sight-head" data-pp-no-hero>
        <div className="wrap">
          {c.banner.eyebrow && <p className="eyebrow eyebrow--gold">{c.banner.eyebrow}</p>}
          <h1 className="pp-sight-head__title">{c.banner.title}</h1>
        </div>
      </section>
      {c.image && (
        <div className="wrap pp-sight-photo">
          <Photo image={c.image} sizes="(max-width: 1200px) 100vw, 1200px" />
        </div>
      )}
      <div className="wrap pp-doc">
        <article className="pp-sight__body">
          {c.intro && <p>{c.intro}</p>}
          <SightBlocks blocks={c.blocks} />
        </article>
      </div>
      {pageKey === "yoga" && (
        <CtaBand title="Start your morning with us" body="Yoga and meditation sessions are part of life at the hotel. Ask our team about timings when you book." bookHref={book} contactHref={propertyPath(property, "contact")} />
      )}
    </>
  );
}
