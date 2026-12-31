import { CtaBand, Photo } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { PageKey, Property, SightBlock } from "../types";
import { SightBlocks } from "./SightPage";

/** Spice list: each heading with the paragraph after it becomes a card; everything else is left as it is. */
function Cards({ blocks }: { blocks: SightBlock[] }) {
  const out: React.ReactNode[] = [];
  let run: { title: string; text: string }[] = [];
  const flush = (k: number) => {
    if (run.length) out.push(<ul key={`g${k}`} className="pp-spice-cards">{run.map((c) => <li key={c.title}><h3>{c.title}</h3><p>{c.text}</p></li>)}</ul>);
    run = [];
  };
  blocks.forEach((b, i) => {
    const next = blocks[i + 1];
    if (b.t === "h3" && next?.t === "p") { run.push({ title: b.text, text: next.text }); return; }
    if (b.t === "p" && blocks[i - 1]?.t === "h3") return;
    flush(i);
    out.push(<SightBlocks key={i} blocks={[b]} />);
  });
  flush(blocks.length);
  return <>{out}</>;
}

// A plain text page with a photo banner (yoga, privacy policy): heading, optional photo, then the text.
export default function DocPage({ property, pageKey }: { property: Property; pageKey: Extract<PageKey, "yoga" | "privacy" | "spices"> }) {
  const c = property.content[pageKey];
  if (!c) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  return (
    <>
      <section className="pp-sight-head" data-pp-no-hero>
        <div className="wrap">
          {c.banner.eyebrow && <p className="eyebrow eyebrow--gold">{c.banner.eyebrow}</p>}
          <h1 className="pp-sight-head__title">{c.banner.title}</h1>
        </div>
      </section>
      {c.image && (
        <div className="wrap pp-sight-photo">
          <Photo image={c.image} sizes="(max-width: 1200px) 100vw, 1200px" />
        </div>
      )}
      <div className={`wrap pp-doc ${pageKey === "spices" ? "pp-doc--wide" : ""}`}>
        <article className="pp-sight__body">
          {c.intro && <p>{c.intro}</p>}
          {pageKey === "spices" ? <Cards blocks={c.blocks} /> : <SightBlocks blocks={c.blocks} />}
        </article>
      </div>
      {pageKey === "yoga" && (
        <CtaBand title="Start your morning with us" body="Yoga and meditation sessions are part of life at the hotel. Ask our team about timings when you book." bookHref={book} contactHref={propertyPath(property, "contact")} />
      )}
    </>
  );
}
