import { CtaBand } from "../components/Blocks";
import OffersList from "../components/OffersList";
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
      <OffersList items={c.offers.map((offer) => ({ offer, contactHref: contact, href: `${propertyPath(property, "offers")}/${offer.id}` }))} />
      <CtaBand title="Make it a stay to remember" body="Book direct for the best available rate, or tell us what you are celebrating and we will plan around it." bookHref={book} contactHref={contact} />
    </>
  );
}
