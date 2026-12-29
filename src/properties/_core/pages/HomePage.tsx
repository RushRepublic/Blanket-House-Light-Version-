import Link from "next/link";
import Image from "next/image";
import { Photo, SectionHead, Split, CtaBand } from "../components/Blocks";
import PageBanner from "../components/PageBanner";
import { propertyPath } from "../paths";
import type { Property } from "../types";

export default function HomePage({ property }: { property: Property }) {
  const { welcome, rooms, features, cta, hero } = property.content.home;
  const roomList = property.content.rooms?.rooms ?? [];
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  const contact = propertyPath(property, "contact");
  const here = (page: string) => (page.startsWith("/") ? page : propertyPath(property, page as Parameters<typeof propertyPath>[1]));

  return (
    <>
      <PageBanner banner={hero} tall>
        <div className="pp-banner__buttons">
          <a href={book} className="btn btn--gold" {...(book.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            Book now
          </a>
          <Link href={contact} className="btn btn--line-light">
            Enquire
          </Link>
        </div>
      </PageBanner>

      <section className="pp-welcome" aria-labelledby="pp-welcome-title">
        <div className="wrap pp-welcome__inner">
          <div className="pp-welcome__text" data-fade>
            <p className="eyebrow eyebrow--gold">{welcome.eyebrow}</p>
            <h2 id="pp-welcome-title" className="h2">{welcome.title}</h2>
            {welcome.subtitle && <p className="pp-welcome__sub">{welcome.subtitle}</p>}
            {welcome.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {welcome.link && (
              <Link href={here(welcome.link.href)} className="text-link">
                {welcome.link.label}
              </Link>
            )}
          </div>
          <div className="pp-welcome__photos" data-fade>
            {welcome.images.map((img, n) => (
              <Photo key={img.alt} image={img} sizes="(max-width: 900px) 50vw, 25vw" className={`pp-welcome__photo pp-welcome__photo--${n + 1}`} />
            ))}
          </div>
        </div>
      </section>

      {roomList.length > 0 && (
        <section className="pp-rooms" aria-labelledby="pp-rooms-title">
          <div className="wrap">
            <SectionHead eyebrow={rooms.eyebrow} title={rooms.title} lede={rooms.lede} center />
            <ul className="pp-roomcards">
              {roomList.map((r) => (
                <li key={r.id} data-fade>
                  <Link href={`${propertyPath(property, "rooms")}#${r.id}`} className="pp-roomcard">
                    <span className="pp-roomcard__photo">
                      <Image src={r.images[0].src} alt={r.images[0].alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw" placeholder="blur" />
                    </span>
                    <span className="pp-roomcard__name">{r.name}</span>
                    <span className="pp-roomcard__tag">{r.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {features.map((f, n) => (
        <Split
          key={f.id}
          id={f.id}
          eyebrow={f.eyebrow}
          title={f.title}
          paragraphs={[f.body]}
          image={f.image}
          flip={n % 2 === 0}
          chips={f.chips}
          link={f.link ? { label: f.link.label, href: here(f.link.href) } : undefined}
        />
      ))}

      <CtaBand title={cta.title} body={cta.body} bookHref={book} contactHref={contact} />
    </>
  );
}
