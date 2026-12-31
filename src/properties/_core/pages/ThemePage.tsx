import Link from "next/link";
import { CtaBand, Photo } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { PageKey, Property } from "../types";

// A page for one kind of guest (family, honeymoon): the resort's ideas as sections of photo cards.
export default function ThemePage({ property, pageKey }: { property: Property; pageKey: Extract<PageKey, "family" | "honeymoon"> }) {
  const c = property.content[pageKey];
  if (!c) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  return (
    <>
      <section className="pp-sight-head" data-pp-no-hero>
        <div className="wrap">
          <p className="eyebrow eyebrow--gold">{c.banner.eyebrow}</p>
          <h1 className="pp-sight-head__title">{c.banner.title}</h1>
          <p className="pp-theme__intro">{c.intro}</p>
        </div>
      </section>
      <div className="wrap pp-sight-photo">
        <Photo image={c.banner.image} sizes="(max-width: 1200px) 100vw, 1200px" />
      </div>
      {c.sections.map((s) => (
        <section key={s.title} className="pp-group pp-theme" aria-label={s.title}>
          <div className="wrap">
            <h2 className="pp-theme__title">{s.title}</h2>
            {s.blurb && <p className="pp-theme__blurb">{s.blurb}</p>}
            {s.items.length > 0 && (
              <ul className="pp-attractions">
                {s.items.map((it) => (
                  <li key={it.name} className="pp-attraction pp-attraction--photo" data-fade>
                    <span className="pp-attraction__media">
                      <Photo image={it.image} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                    </span>
                    <div className="pp-attraction__text">
                      <h3 className="h3">{it.name}</h3>
                      {it.note && <p>{it.note}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {s.list && (
              <ul className="pp-sight__list pp-theme__list">
                {s.list.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
            {s.link && (
              <p className="pp-theme__link">
                <Link href={propertyPath(property, s.link.page)} className="btn pp-btn-line">{s.link.label}</Link>
              </p>
            )}
          </div>
        </section>
      ))}
      <CtaBand title={c.closing.title} body={c.closing.body} bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
