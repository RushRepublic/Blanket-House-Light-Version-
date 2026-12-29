import PageBanner from "../components/PageBanner";
import Gallery from "../components/Gallery";
import type { Property } from "../types";

export default function GalleryPage({ property }: { property: Property }) {
  const c = property.content.gallery;
  if (!c) return null;
  return (
    <>
      <PageBanner banner={c.banner} />
      <section className="pp-group">
        <div className="wrap">
          <Gallery categories={c.categories} items={c.items} />
        </div>
      </section>
    </>
  );
}
