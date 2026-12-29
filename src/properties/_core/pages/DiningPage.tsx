import PageBanner from "../components/PageBanner";
import { CtaBand, Photo, Split } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Property } from "../types";

export default function DiningPage({ property }: { property: Property }) {
  const c = property.content.dining;
  if (!c) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  return (
    <>
      <PageBanner banner={c.banner} />
      <section className="pp-intro">
        <div className="wrap" data-fade>
          <p className="pp-intro__text">{c.intro}</p>
        </div>
      </section>
      {c.venues.map((v, n) => (
        <Split key={v.id} id={v.id} eyebrow={v.eyebrow} title={v.title} paragraphs={v.paragraphs} image={v.image} flip={n % 2 === 1} />
      ))}
      <section className="pp-strip" aria-label="From the kitchen">
        <ul className="wrap pp-strip__list">
          {c.gallery.map((img) => (
            <li key={img.alt} data-fade>
              <Photo image={img} sizes="(max-width: 700px) 50vw, 25vw" />
            </li>
          ))}
        </ul>
      </section>
      <CtaBand title="Reserve your table, or your stay" body="Dine with us during your stay, or call ahead to reserve a candle-light dinner." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
