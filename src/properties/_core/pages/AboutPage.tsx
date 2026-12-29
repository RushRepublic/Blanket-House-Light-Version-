import PageBanner from "../components/PageBanner";
import { CtaBand, SectionHead, Split } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Property } from "../types";

export default function AboutPage({ property }: { property: Property }) {
  const c = property.content.about;
  if (!c) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  return (
    <>
      <PageBanner banner={c.banner} />
      <section className="pp-intro">
        <div className="wrap" data-fade>
          {c.paragraphs.map((p) => (
            <p key={p} className="pp-intro__text">{p}</p>
          ))}
        </div>
      </section>
      {c.sections.map((s, n) => (
        <Split key={s.title} title={s.title} paragraphs={[s.body]} image={s.image} flip={n % 2 === 1} />
      ))}
      <section className="pp-why" aria-label="Why choose us">
        <div className="wrap">
          <SectionHead center eyebrow="What sets us apart" title="Why choose us" />
          <ul className="pp-why__list">
            {c.why.map((w, n) => (
              <li key={w.title} data-fade>
                <span className="pp-why__num" aria-hidden="true">{String(n + 1).padStart(2, "0")}</span>
                <h3 className="pp-why__name">{w.title}</h3>
                <p>{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Book your blissful getaway" body="Your sanctuary awaits. Book direct and embrace the art of unwinding." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
