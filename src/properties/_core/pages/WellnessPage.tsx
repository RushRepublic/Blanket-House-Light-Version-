import PageBanner from "../components/PageBanner";
import { CtaBand, Split } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Property } from "../types";

export default function WellnessPage({ property }: { property: Property }) {
  const c = property.content.wellness;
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
      <Split title={c.intro.title} paragraphs={c.intro.paragraphs} image={c.intro.image} />
      {c.blocks.map((b, n) => (
        <Split key={b.title} title={b.title} paragraphs={[b.body]} image={b.image} flip={n % 2 === 0} />
      ))}
      <CtaBand title="Rest, restore, return" body="Ask our team to shape a wellness programme around your stay." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
