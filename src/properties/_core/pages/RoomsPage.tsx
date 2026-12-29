import RoomGallery from "../components/RoomGallery";
import PageBanner from "../components/PageBanner";
import { CtaBand, Split } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Property } from "../types";

export default function RoomsPage({ property }: { property: Property }) {
  const content = property.content.rooms;
  if (!content) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  return (
    <>
      <PageBanner banner={content.banner} />
      <nav className="pp-jump wrap" aria-label="Jump to a room type">
        {content.rooms.map((r) => (
          <a key={r.id} href={`#${r.id}`}>{r.name}</a>
        ))}
      </nav>
      {content.rooms.map((r, n) => (
        <Split key={r.id} id={r.id} eyebrow={r.tagline} title={r.name} paragraphs={r.paragraphs} facts={r.facts} image={r.images[0]} media={<RoomGallery name={r.name} images={r.images} />} flip={n % 2 === 1} />
      ))}
      <CtaBand title={`Book your stay at ${property.shortName}`} body="Choose your cottage, tree house or villa, and book direct for the best rate." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
