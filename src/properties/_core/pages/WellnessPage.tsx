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
      <PageBanner banner={c.banner} />
      <Split title={c.intro.title} paragraphs={c.intro.paragraphs} image={c.intro.image} />
      {c.blocks.map((b, n) => (
        <Split key={b.title} title={b.title} paragraphs={[b.body]} image={b.image} flip={n % 2 === 0} />
      ))}
      <section className="pp-intro pp-intro--list">
        <div className="wrap" data-fade>
          <h2 className="h2">{c.therapies.title}</h2>
          <ul className="pp-chips pp-chips--large">
            {c.therapies.names.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Rest, restore, return" body="Ask our team to shape a wellness programme around your stay." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
