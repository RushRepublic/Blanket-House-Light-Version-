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
      <PageBanner banner={c.banner} />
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
      <CtaBand title="Everything is steps away" body="Stay with us and make the most of the resort." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
