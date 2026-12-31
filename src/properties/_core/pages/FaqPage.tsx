import { CtaBand } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Property } from "../types";

export default function FaqPage({ property }: { property: Property }) {
  const c = property.content.faq;
  if (!c) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.groups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <section className="pp-sight-head" data-pp-no-hero>
        <div className="wrap">
          <p className="eyebrow eyebrow--gold">{c.banner.eyebrow}</p>
          <h1 className="pp-sight-head__title">{c.banner.title}</h1>
          <p className="pp-theme__intro">{c.intro}</p>
        </div>
      </section>
      <section className="pp-faq pp-faq--page" aria-label="Frequently asked questions">
        <div className="wrap">
          {c.groups.map((g) => (
            <div key={g.title} className="pp-faq__group">
              <h2 className="pp-theme__title">{g.title}</h2>
              <div className="pp-faq__list pp-faq__list--left" data-fade>
                {g.items.map((f) => (
                  <details key={f.q} className="pp-faq__item">
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      </section>
      <CtaBand title="Still have a question?" body="Our reservations team is happy to help with dates, rooms and plans." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
