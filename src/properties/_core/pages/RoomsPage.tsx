import RoomGallery from "../components/RoomGallery";
import PageBanner from "../components/PageBanner";
import { CtaBand, SectionHead, Split } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Property } from "../types";

const viewLink = (property: Property, id: string) => `${propertyPath(property, "rooms")}/${id}`;

export default function RoomsPage({ property }: { property: Property }) {
  const content = property.content.rooms;
  if (!content) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  const faqSchema = content.faq && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <PageBanner banner={content.banner} />
      <nav className="pp-jump wrap" aria-label="Jump to a room type">
        {content.rooms.map((r) => (
          <a key={r.id} href={`#${r.id}`}>{r.name}</a>
        ))}
      </nav>
      {content.comforts && (
        <section className="pp-comforts" aria-label="In-room comforts">
          <div className="wrap">
            <SectionHead center eyebrow="Every room" title="In-room comforts & conveniences" />
            <ul className="pp-chips">
              {content.comforts.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {content.rooms.map((r, n) => (
        <Split key={r.id} id={r.id} eyebrow={r.tagline} title={r.name} paragraphs={r.paragraphs} facts={r.facts} link={r.detail ? { label: "View room details", href: viewLink(property, r.id) } : undefined} image={r.images[0]} media={<RoomGallery name={r.name} images={r.images} />} flip={n % 2 === 1} />
      ))}
      {content.faq && (
        <section className="pp-faq" aria-label="Frequently asked questions">
          <div className="wrap">
            <SectionHead center eyebrow="Good to know" title="Frequently asked questions" />
            <div className="pp-faq__list" data-fade>
              {content.faq.map((f) => (
                <details key={f.q} className="pp-faq__item">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        </section>
      )}
      <CtaBand title={`Book your stay at ${property.shortName}`} body="Choose your room or villa, and book direct for the best rate." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
