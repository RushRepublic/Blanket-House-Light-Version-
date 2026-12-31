import { SectionHead } from "../components/Blocks";
import PageBanner from "../components/PageBanner";
import EnquiryForm from "../components/EnquiryForm";
import type { Property } from "../types";

const digits = (v: string) => v.replace(/[^\d+]/g, "");

export default function ContactPage({ property }: { property: Property }) {
  const c = property.content.contact;
  const k = property.contact;
  const book = property.bookingUrl;
  return (
    <>
      <PageBanner banner={c.banner} />
      <section className="pp-contact">
        <div className="wrap pp-contact__inner">
          <div className="pp-contact__details" data-fade>
            <p className="eyebrow eyebrow--gold">{property.name}</p>
            <h2 className="h2">Reservations</h2>
            <p>{c.intro}</p>
            {book && (
              <p>
                <a href={book} className="btn btn--gold" target="_blank" rel="noopener noreferrer">
                  Book online
                </a>
              </p>
            )}
            <dl>
              <dt>Call us</dt>
              <dd>
                {k.phones.map((p) => (
                  <a key={p} href={`tel:${digits(p)}`}>{p}</a>
                ))}
              </dd>
              <dt>WhatsApp</dt>
              <dd><a href={`https://wa.me/${digits(k.whatsapp).replace(/^\+/, "")}`} target="_blank" rel="noopener noreferrer">{k.whatsapp}</a></dd>
              <dt>Email</dt>
              <dd><a href={`mailto:${k.email}`}>{k.email}</a></dd>
              <dt>Find us</dt>
              <dd>
                <address>
                  {k.address.map((line) => (
                    <span key={line}>{line}<br /></span>
                  ))}
                </address>
                {k.mapUrl && <a className="text-link" href={k.mapUrl} target="_blank" rel="noopener noreferrer">Open in Maps</a>}
              </dd>
            </dl>
          </div>
          <div className="pp-contact__form" data-fade>
            <h2 className="h3">Send an enquiry</h2>
            <EnquiryForm stayId={property.stayId} resortName={property.name} />
          </div>
        </div>
      </section>
      {c.faq && (
        <section className="pp-faq" aria-label="Frequently asked questions">
          <div className="wrap">
            <SectionHead center eyebrow="Good to know" title="Frequently asked questions" />
            <div className="pp-faq__list" data-fade>
              {c.faq.map((f) => (
                <details key={f.q} className="pp-faq__item">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }}
          />
        </section>
      )}
    </>
  );
}
