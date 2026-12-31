import Link from "next/link";
import { CtaBand, Photo } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Offer, Property } from "../types";

// One package on its own page (the same details as the pop-up on the Offers page).
export default function OfferPage({ property, offer: o }: { property: Property; offer: Offer }) {
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  const contact = propertyPath(property, "contact");
  const list = propertyPath(property, "offers");
  return (
    <>
      <section className="pp-sight-head" data-pp-no-hero>
        <div className="wrap">
          <nav className="pp-crumbs" aria-label="Breadcrumb">
            <Link href={propertyPath(property)}>{property.shortName}</Link>
            <span aria-hidden="true">/</span>
            <Link href={list}>Packages</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{o.name}</span>
          </nav>
          <p className="eyebrow eyebrow--gold">{o.stay}</p>
          <h1 className="pp-sight-head__title">{o.name}</h1>
        </div>
      </section>
      <div className="wrap pp-sight-photo">
        <Photo image={o.image} sizes="(max-width: 1200px) 100vw, 1200px" />
      </div>
      <div className="wrap pp-sight">
        <article className="pp-sight__body">
          {o.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <h2 className="pp-sight__h2">Package inclusions</h2>
          <ul className="pp-sight__list">{o.inclusions.map((x) => <li key={x}>{x}</li>)}</ul>
          <h2 className="pp-sight__h2">Signature experiences</h2>
          <ul className="pp-sight__list">{o.experiences.map((x) => <li key={x}>{x}</li>)}</ul>
          <h2 className="pp-sight__h2">Terms &amp; conditions</h2>
          <ul className="pp-sight__list">{o.terms.map((x) => <li key={x}>{x}</li>)}</ul>
        </article>
        <aside className="pp-sight__facts" aria-label="Package rate">
          <h2 className="pp-sight__facts-title">Package rate</h2>
          <p className="pp-sight__price">{o.price}</p>
          <a href={book} className="btn btn--gold" {...(book.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>Book now</a>
          <Link href={contact} className="btn pp-btn-line">Enquire about this package</Link>
          <Link href={list} className="pp-sight__back">All packages</Link>
        </aside>
      </div>
      <CtaBand title="Make it a stay to remember" body="Book direct for the best available rate, or tell us what you are celebrating and we will plan around it." bookHref={book} contactHref={contact} />
    </>
  );
}
