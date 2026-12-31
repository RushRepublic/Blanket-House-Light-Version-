import Link from "next/link";
import { CtaBand, Photo } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Attraction, Property, SightBlock } from "../types";

const sightHref = (property: Property, a: Attraction) => `${propertyPath(property, "explore")}/${a.slug}`;

/** The text of a sight, block by block. Each question is followed by its answer as a paragraph. */
export function SightBlocks({ blocks }: { blocks: SightBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === "ul") {
          return (
            <ul key={i} className="pp-sight__list">
              {b.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (b.t === "img") return <Photo key={i} image={b.image} sizes="(max-width: 900px) 100vw, 720px" className="pp-sight__figure" />;
        if (b.t === "h2") return <h2 key={i} className="pp-sight__h2">{b.text}</h2>;
        if (b.t === "h3") return <h3 key={i} className="pp-sight__h3">{b.text}</h3>;
        if (b.t === "q") return <h3 key={i} className="pp-sight__q">{b.text}</h3>;
        return <p key={i}>{b.text}</p>;
      })}
    </>
  );
}

export default function SightPage({ property, attractions, index }: { property: Property; attractions: Attraction[]; index: number }) {
  const a = attractions[index];
  const page = a.page!;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  const exploreHref = propertyPath(property, "explore");
  const heading = page.title ?? a.name;
  const others = attractions.filter((o, i) => i !== index && o.slug && o.page);
  // The three places after this one in the list (wrapping round), so every page points somewhere new.
  const after = [...others.slice(index), ...others.slice(0, index)].slice(0, 3);
  const distance = /from|beside/i.test(a.distance) ? a.distance : `${a.distance} from the resort`;

  return (
    <>
      <section className="pp-sight-head" data-pp-no-hero>
        <div className="wrap">
          <nav className="pp-crumbs" aria-label="Breadcrumb">
            <Link href={propertyPath(property)}>{property.shortName}</Link>
            <span aria-hidden="true">/</span>
            <Link href={exploreHref}>Explore Munnar</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{a.name}</span>
          </nav>
          <p className="eyebrow eyebrow--gold">{distance}</p>
          <h1 className="pp-sight-head__title">{heading}</h1>
        </div>
      </section>

      <div className="wrap pp-sight-photo">
        <Photo image={page.image} sizes="(max-width: 1200px) 100vw, 1200px" className="pp-sight-photo__img" />
      </div>

      <div className="wrap pp-sight">
        <article className="pp-sight__body">
          <SightBlocks blocks={page.blocks} />
        </article>
        <aside className="pp-sight__facts" aria-label="At a glance">
          <h2 className="pp-sight__facts-title">At a glance</h2>
          <dl>
            <dt>Distance</dt>
            <dd>{a.distance}</dd>
            {a.timings && (
              <>
                <dt>Timings</dt>
                <dd>{a.timings}</dd>
              </>
            )}
            {a.highlights && (
              <>
                <dt>Highlights</dt>
                <dd>{a.highlights}</dd>
              </>
            )}
          </dl>
          <a href={book} className="btn btn--gold" {...(book.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            Book your stay
          </a>
          <Link href={exploreHref} className="pp-sight__back">All places to visit</Link>
        </aside>
      </div>

      {after.length > 0 && (
        <section className="pp-group pp-sight-more" aria-label="More places to visit">
          <div className="wrap">
            <h2 className="h2 pp-sight-more__title">More places to visit</h2>
            <ul className="pp-attractions">
              {after.map((o) => (
                <li key={o.slug} className="pp-attraction pp-attraction--photo">
                  <Link href={sightHref(property, o)} className="pp-attraction__media" aria-label={o.name}>
                    <Photo image={o.image!} sizes="(max-width: 640px) 100vw, 33vw" />
                  </Link>
                  <div className="pp-attraction__text">
                    <p className="pp-attraction__distance">{o.distance}</p>
                    <h3 className="h3"><Link href={sightHref(property, o)}>{o.name}</Link></h3>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand title="Base yourself by the river" body="Stay with us and explore Munnar at your own pace, then come back to the sound of the water." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
