import PageBanner from "../components/PageBanner";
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
      <PageBanner banner={c.banner} />
      <section className="pp-intro">
        <div className="wrap" data-fade>
          <p className="pp-intro__text">{c.intro}</p>
        </div>
      </section>
      {c.offers.map((o, n) => (
        <section key={o.id} id={o.id} className={`pp-split pp-offer ${n % 2 === 1 ? "pp-split--flip" : ""}`}>
          <div className="wrap pp-split__inner">
            <div className="pp-split__media" data-fade>
              <Photo image={o.image} sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className="pp-split__text" data-fade>
              <p className="eyebrow eyebrow--gold">{o.stay}</p>
              <h2 className="h2">{o.name}</h2>
              <p className="pp-offer__price">{o.price}</p>
              {o.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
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
              <p className="pp-offer__actions">
                <a href={contact} className="btn btn--gold">Enquire about this package</a>
              </p>
            </div>
          </div>
        </section>
      ))}
      <CtaBand title="Make it a stay to remember" body="Book direct for the best available rate, or tell us what you are celebrating and we will plan around it." bookHref={book} contactHref={contact} />
    </>
  );
}
