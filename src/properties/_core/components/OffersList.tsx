"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { lockScroll } from "@/components/SmoothScroll";
import type { Offer } from "../types";
import { Photo } from "./Blocks";

// Package ticket rows. "Explore offer details" opens a scrollable pop-up with the full details of that one package.
// Used by each resort's Offers page and, with the resort name added, by the main site's Offers page, so both look the same.
export type OfferItem = { offer: Offer; contactHref: string; resort?: string; place?: string; href?: string };

export default function OffersList({ items, bare = false }: { items: OfferItem[]; bare?: boolean }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const close = useCallback(() => setOpenId(null), []);
  const open = items.find((x) => x.offer.id === openId) ?? null;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!openId) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    if (panel.current) panel.current.scrollTop = 0;
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      opener.current?.focus({ preventScroll: true });
    };
  }, [openId, close]);

  return (
    <>
      <div className={bare ? undefined : "wrap"}>
      <ul className={`pp-tickets ${bare ? "pp-tickets--bare" : ""}`}>
        {items.map(({ offer: o, contactHref, resort, place }, i) => (
          <li key={o.id} id={o.id} className="pp-ticket-item" data-fade>
            <article className="pp-ticket">
              <div className="pp-ticket__media">
                <Photo image={o.image} sizes="(max-width: 800px) 100vw, 260px" className="pp-ticket__photo" />
                <span className="pp-ticket__no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="pp-ticket__main">
                <p className="pp-ticket__meta">{resort ? `${resort}${place ? ` · ${place}` : ""}` : o.stay}</p>
                <h2 className="pp-ticket__title">{o.name}</h2>
                <p className="pp-ticket__text">{o.paragraphs[0]}</p>
                {resort && <p className="pp-ticket__stay">{o.stay}</p>}
                <button
                  type="button"
                  className="pp-ticket__more"
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setOpenId(o.id);
                  }}
                >
                  Explore offer details <span aria-hidden="true">→</span>
                </button>
              </div>
              <div className="pp-ticket__stub">
                <p className="pp-ticket__price">
                  <span>Package rate</span>
                  <strong>{o.price}</strong>
                </p>
                <a href={contactHref} className="btn btn--gold pp-ticket__cta">Enquire</a>
              </div>
            </article>
          </li>
        ))}
      </ul>
      </div>

      {mounted && open &&
        createPortal(
          <div className="pp-od" role="dialog" aria-modal="true" aria-label="Offer details" onClick={close}>
            <div ref={panel} className="pp-od__panel" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
              <div className="pp-od__bar">
                <p className="pp-od__bar-title">Offer details</p>
                <button ref={closeBtn} type="button" className="pp-od__close" aria-label="Close" onClick={close}>×</button>
              </div>
              {[open].map(({ offer: o, contactHref, resort, href }) => (
                <section key={o.id} id={`pp-od-${o.id}`} className="pp-od__offer">
                  <Photo image={o.image} sizes="(max-width: 900px) 100vw, 880px" className="pp-od__photo" />
                  <div className="pp-od__head">
                    <div>
                      <p className="eyebrow eyebrow--gold">{resort ? `${resort} · ${o.stay}` : o.stay}</p>
                      <h2 className="pp-od__title">{o.name}</h2>
                    </div>
                    <p className="pp-od__price">{o.price}</p>
                  </div>
                  {o.paragraphs.map((p) => (
                    <p key={p} className="pp-od__text">{p}</p>
                  ))}
                  <div className="pp-od__cols">
                    <div>
                      <h3 className="pp-offer__sub">Package inclusions</h3>
                      <ul className="pp-facts">{o.inclusions.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>
                    <div>
                      <h3 className="pp-offer__sub">Signature experiences</h3>
                      <ul className="pp-chips">{o.experiences.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>
                  </div>
                  <h3 className="pp-offer__sub">Terms &amp; conditions</h3>
                  <ul className="pp-od__terms">{o.terms.map((x) => <li key={x}>{x}</li>)}</ul>
                  <p className="pp-od__actions">
                    <a href={contactHref} className="btn btn--gold">Enquire about this package</a>
                    {href && <a href={href} className="pp-od__page">Open this package as a page</a>}
                  </p>
                </section>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
