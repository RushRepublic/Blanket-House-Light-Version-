import Link from "next/link";
import { CtaBand, Photo } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Property } from "../types";

export default function ExplorePage({ property }: { property: Property }) {
  const c = property.content.explore;
  if (!c) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  return (
    <>
      <h1 className="pp-sr-only">{c.banner.title}</h1>
      <section className="pp-intro pp-intro--first" data-pp-no-hero>
        <div className="wrap" data-fade>
          <p className="pp-intro__text">{c.intro}</p>
        </div>
      </section>
      <section className="pp-group" aria-label="Nearby attractions">
        <div className="wrap">
          <ul className="pp-attractions">
            {c.attractions.map((a) => (
              <li key={a.name} className={`pp-attraction ${a.slug && a.page ? "pp-attraction--photo" : ""}`} data-fade>
                {a.slug && a.page && a.image && (
                  <Link href={`${propertyPath(property, "explore")}/${a.slug}`} className="pp-attraction__media" aria-label={`${a.name}: read more`}>
                    <Photo image={a.image} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                  </Link>
                )}
                <div className="pp-attraction__text">
                <p className="pp-attraction__distance">{/ from /.test(a.distance) ? a.distance : `${a.distance} from the resort`}</p>
                <h3 className="h3">{a.slug && a.page ? <Link href={`${propertyPath(property, "explore")}/${a.slug}`}>{a.name}</Link> : a.name}</h3>
                <p>{a.body}</p>
                {(a.timings || a.highlights) && (
                  <dl className="pp-attraction__meta">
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
                )}
                {a.slug && a.page && (
                  <Link href={`${propertyPath(property, "explore")}/${a.slug}`} className="pp-attraction__more">Read more</Link>
                )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Base yourself by the river" body="Stay with us and explore Munnar at your own pace, then come back to the sound of the water." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
