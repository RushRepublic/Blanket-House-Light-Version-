import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Img, NamedPhoto } from "../types";

export function Photo({ image, sizes, className }: { image: Img; sizes: string; className?: string }) {
  return (
    <span className={`pp-photo ${className ?? ""}`}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} placeholder="blur" style={image.focus ? { objectPosition: image.focus } : undefined} />
    </span>
  );
}

export function SectionHead({ eyebrow, title, lede, center = false }: { eyebrow?: string; title: string; lede?: string; center?: boolean }) {
  return (
    <header className={`pp-head ${center ? "pp-head--center" : ""}`} data-fade>
      {eyebrow && <p className="eyebrow eyebrow--gold">{eyebrow}</p>}
      <h2 className="h2">{title}</h2>
      {lede && <p className="pp-lede">{lede}</p>}
    </header>
  );
}

/** Photo on one side, words on the other. `flip` swaps the sides; sections alternate automatically in lists. */
export function Split({
  id,
  eyebrow,
  title,
  paragraphs,
  image,
  media,
  flip = false,
  link,
  chips,
  facts,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  paragraphs: string[];
  image: Img;
  /** Replaces the single photo, e.g. with a thumbnail gallery. */
  media?: ReactNode;
  flip?: boolean;
  link?: { label: string; href: string };
  chips?: string[];
  facts?: string[];
  children?: ReactNode;
}) {
  return (
    <section id={id} className={`pp-split ${flip ? "pp-split--flip" : ""}`}>
      <div className="wrap pp-split__inner">
        <div className="pp-split__media" data-fade>
          {media ?? <Photo image={image} sizes="(max-width: 900px) 100vw, 50vw" />}
        </div>
        <div className="pp-split__text" data-fade>
          {eyebrow && <p className="eyebrow eyebrow--gold">{eyebrow}</p>}
          <h2 className="h2">{title}</h2>
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {facts && (
            <ul className="pp-facts">
              {facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
          {chips && (
            <ul className="pp-chips">
              {chips.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          )}
          {link && (
            <Link href={link.href} className="text-link">
              {link.label}
            </Link>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

/** A grid of named photographs (activities, facilities). */
export function PhotoGrid({ items }: { items: NamedPhoto[] }) {
  return (
    <ul className="pp-grid">
      {items.map((it) => (
        <li key={it.name} className="pp-card" data-fade>
          <Photo image={it.image} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
          <span className="pp-card__label">{it.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function Chips({ items, label }: { items: string[]; label?: string }) {
  return (
    <div className="pp-also">
      {label && <p className="pp-also__label">{label}</p>}
      <ul className="pp-chips">
        {items.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </div>
  );
}

/** Closing call to action: book, or get in touch. */
export function CtaBand({ title, body, bookHref, contactHref }: { title: string; body: string; bookHref: string; contactHref: string }) {
  const external = bookHref.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <section className="pp-cta" aria-label="Book your stay">
      <div className="wrap pp-cta__inner" data-fade>
        <h2 className="h2">{title}</h2>
        <p>{body}</p>
        <div className="pp-cta__buttons">
          <a href={bookHref} className="btn btn--gold" {...external}>
            Book now
          </a>
          <Link href={contactHref} className="btn btn--line-light">
            Send an enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
