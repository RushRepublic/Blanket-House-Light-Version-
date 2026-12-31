import Link from "next/link";
import RoomGallery from "../components/RoomGallery";
import { CtaBand } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Property, Room } from "../types";
import { SightBlocks } from "./SightPage";

// One room or cottage on its own page: photos, the longer write-up, and a booking box.
export default function RoomPage({ property, room: r }: { property: Property; room: Room }) {
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  const list = propertyPath(property, "rooms");
  const contact = propertyPath(property, "contact");
  const detail = r.detail!;
  return (
    <>
      <section className="pp-sight-head" data-pp-no-hero>
        <div className="wrap">
          <nav className="pp-crumbs" aria-label="Breadcrumb">
            <Link href={propertyPath(property)}>{property.shortName}</Link>
            <span aria-hidden="true">/</span>
            <Link href={list}>Rooms</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{r.name}</span>
          </nav>
          <p className="eyebrow eyebrow--gold">{r.tagline}</p>
          <h1 className="pp-sight-head__title">{detail.title ?? r.name}</h1>
        </div>
      </section>
      <div className="wrap pp-room-gallery">
        <RoomGallery name={r.name} images={r.images} />
      </div>
      <div className="wrap pp-sight">
        <article className="pp-sight__body">
          <SightBlocks blocks={detail.blocks} />
        </article>
        <aside className="pp-sight__facts" aria-label="At a glance">
          <h2 className="pp-sight__facts-title">At a glance</h2>
          {r.facts && (
            <ul className="pp-sight__list">
              {r.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
          <a href={book} className="btn btn--gold" {...(book.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>Book this room</a>
          <Link href={contact} className="btn pp-btn-line">Ask us a question</Link>
          <Link href={list} className="pp-sight__back">All rooms</Link>
        </aside>
      </div>
      <CtaBand title={`Book your stay at ${property.shortName}`} body="Book direct for the best available rate, or write to us and we will help you choose the right room." bookHref={book} contactHref={contact} />
    </>
  );
}
