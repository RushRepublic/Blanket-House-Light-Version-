import Link from "next/link";
import { CtaBand, Photo } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Property } from "../types";

export default function StoriesPage({ property }: { property: Property }) {
  const c = property.content.stories;
  if (!c) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  const base = propertyPath(property, "stories");
  return (
    <>
      <section className="pp-sight-head" data-pp-no-hero>
        <div className="wrap">
          <p className="eyebrow eyebrow--gold">{c.banner.eyebrow}</p>
          <h1 className="pp-sight-head__title">{c.banner.title}</h1>
          <p className="pp-theme__intro">{c.intro}</p>
        </div>
      </section>
      <section className="pp-group" aria-label="Stories">
        <div className="wrap">
          <ul className="pp-attractions">
            {c.stories.map((s) => (
              <li key={s.slug} className="pp-attraction pp-attraction--photo" data-fade>
                <Link href={`${base}/${s.slug}`} className="pp-attraction__media" aria-label={s.title}>
                  <Photo image={s.image} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                </Link>
                <div className="pp-attraction__text">
                  <h3 className="h3"><Link href={`${base}/${s.slug}`}>{s.title}</Link></h3>
                  <p>{s.excerpt}</p>
                  <Link href={`${base}/${s.slug}`} className="pp-attraction__more">Read the story</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="See it for yourself" body="Every story here begins on the banks of the river. Come and stay." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
