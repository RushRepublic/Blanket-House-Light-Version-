import Link from "next/link";
import { CtaBand, Photo } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Property, Story } from "../types";
import { SightBlocks } from "./SightPage";

export default function StoryPage({ property, story, more }: { property: Property; story: Story; more: Story[] }) {
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  const list = propertyPath(property, "stories");
  return (
    <>
      <section className="pp-sight-head" data-pp-no-hero>
        <div className="wrap">
          <nav className="pp-crumbs" aria-label="Breadcrumb">
            <Link href={propertyPath(property)}>{property.shortName}</Link>
            <span aria-hidden="true">/</span>
            <Link href={list}>Stories</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{story.title}</span>
          </nav>
          <h1 className="pp-sight-head__title">{story.title}</h1>
        </div>
      </section>
      <div className="wrap pp-sight-photo">
        <Photo image={story.image} sizes="(max-width: 1200px) 100vw, 1200px" />
      </div>
      <div className="wrap pp-doc">
        <article className="pp-sight__body">
          <SightBlocks blocks={story.blocks} />
        </article>
      </div>
      {more.length > 0 && (
        <section className="pp-group pp-sight-more" aria-label="More stories">
          <div className="wrap">
            <h2 className="h2 pp-sight-more__title">More stories</h2>
            <ul className="pp-attractions">
              {more.map((s) => (
                <li key={s.slug} className="pp-attraction pp-attraction--photo">
                  <Link href={`${list}/${s.slug}`} className="pp-attraction__media" aria-label={s.title}>
                    <Photo image={s.image} sizes="(max-width: 640px) 100vw, 33vw" />
                  </Link>
                  <div className="pp-attraction__text">
                    <h3 className="h3"><Link href={`${list}/${s.slug}`}>{s.title}</Link></h3>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand title="See it for yourself" body="Every story here begins on the banks of the river. Come and stay." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
