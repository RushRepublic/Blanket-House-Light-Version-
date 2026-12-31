import PageBanner from "../components/PageBanner";
import { CtaBand, PhotoGrid } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Property } from "../types";

export default function FacilitiesPage({ property }: { property: Property }) {
  const c = property.content.facilities;
  if (!c) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  return (
    <>
      {c.plainHeading ? (
        <section className="pp-sight-head" data-pp-no-hero>
          <div className="wrap">
            {c.banner.eyebrow && <p className="eyebrow eyebrow--gold">{c.banner.eyebrow}</p>}
            <h1 className="pp-sight-head__title">{c.banner.title}</h1>
          </div>
        </section>
      ) : (
        <PageBanner banner={c.banner} />
      )}
      <section className="pp-intro">
        <div className="wrap" data-fade>
          <p className="pp-intro__text">{c.intro}</p>
        </div>
      </section>
      <section className="pp-group" aria-label="Facilities">
        <div className="wrap">
          <PhotoGrid items={c.items} />
        </div>
      </section>
      {c.details && (
        <section className="pp-group" aria-label="About the facilities">
          <div className="wrap">
            <ul className="pp-attractions">
              {c.details.map((d) => (
                <li key={d.title} className="pp-attraction" data-fade>
                  <h3 className="h3">{d.title}</h3>
                  {d.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {d.facts && (
                    <ul className="pp-facts">
                      {d.facts.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand title="Everything is steps away" body="Stay with us and make the most of the resort." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
