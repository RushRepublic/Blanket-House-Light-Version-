import { CtaBand, Photo } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Property } from "../types";

export default function OffersPage({ property }: { property: Property }) {
  const c = property.content.offers;
  if (!c) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  const contact = propertyPath(property, "contact");
  return (
    <>
      {/* No photo banner on this page: the heading stays for screen readers, and the header uses its solid style from the top. */}
      <h1 className="pp-sr-only">{c.banner.title}</h1>
      <section className="pp-intro pp-intro--first" data-pp-no-hero>
        <div className="wrap" data-fade>
          <p className="pp-intro__text">{c.intro}</p>
        </div>
      </section>
      {c.offers.map((o) => (
        <section key={o.id} id={o.id} className="pp-offer">
          <div className="wrap">
            <div className="pp-offer__hero" data-fade>
              <Photo image={o.image} sizes="(max-width: 1300px) 100vw, 1240px" className="pp-offer__photo" />
              <p className="pp-offer__badge">{o.price}</p>
            </div>
            <div className="pp-offer__body">
              <div className="pp-offer__intro" data-fade>
                <p className="eyebrow eyebrow--gold">{o.stay}</p>
                <h2 className="h2">{o.name}</h2>
                {o.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <p className="pp-offer__actions">
                  <a href={contact} className="btn btn--gold">Enquire about this package</a>
                </p>
              </div>
              <div className="pp-offer__details" data-fade>
                <h3 className="pp-offer__sub">Package inclusions</h3>
                <ul className="pp-facts">
                  {o.inclusions.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <h3 className="pp-offer__sub">Signature experiences</h3>
                <ul className="pp-chips">
                  {o.experiences.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <details className="pp-offer__terms">
                  <summary>Terms &amp; conditions</summary>
                  <ul>
                    {o.terms.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </details>
              </div>
            </div>
          </div>
        </section>
      ))}
      <CtaBand title="Make it a stay to remember" body="Book direct for the best available rate, or tell us what you are celebrating and we will plan around it." bookHref={book} contactHref={contact} />
    </>
  );
}
