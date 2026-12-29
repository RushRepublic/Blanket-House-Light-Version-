"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { trackClick } from "@/lib/track";

// Slim bar pinned to the right edge of every page: menu, reserve, call, WhatsApp, email.
// Contact values in site.ts are still "[placeholders]" until the client supplies them; until then
// each icon falls back to the booking form instead of producing a dead tel:/mailto: link.
//
// On phones the bar is docked: only a small tab shows at the right edge. Swiping it in (or tapping the
// tab) slides the whole bar out; it tucks away again after a few seconds, when the page is scrolled,
// or when the visitor taps elsewhere. On larger screens it is always fully visible.
const isReal = (v: string) => v.trim() !== "" && !v.trim().startsWith("[");
const digits = (v: string) => v.replace(/[^\d+]/g, "");

const IDLE_MS = 6000;

/** A resort passes its own contact details; the brand pages use the brand ones from site.ts. */
export type StickyContact = { phone: string; whatsapp: string; email: string };

type Props = { menuOpen: boolean; onMenu: () => void; reserveHref: string; contact?: StickyContact };

export default function StickyWidget({ menuOpen, onMenu, reserveHref, contact = site }: Props) {
  const phone = isReal(contact.phone) ? `tel:${digits(contact.phone)}` : reserveHref;
  const whatsapp = isReal(contact.whatsapp) ? `https://wa.me/${digits(contact.whatsapp).replace(/^\+/, "")}` : reserveHref;
  const email = isReal(contact.email) ? `mailto:${contact.email}` : reserveHref;
  const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

  const bar = useRef<HTMLElement>(null);
  const [docked, setDocked] = useState(false); // true on phones/small tablets
  const [open, setOpen] = useState(false);
  const idle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const sync = () => setDocked(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const shown = !docked || open || menuOpen;

  const close = useCallback(() => {
    clearTimeout(idle.current);
    setOpen(false);
  }, []);
  const keepOpen = useCallback(() => {
    clearTimeout(idle.current);
    idle.current = setTimeout(() => setOpen(false), IDLE_MS);
  }, []);
  const show = useCallback(() => {
    setOpen(true);
    keepOpen();
  }, [keepOpen]);

  // While it is out: tap anywhere else, or scroll the page, to tuck it away.
  useEffect(() => {
    if (!docked || !open) return;
    const lastY = window.scrollY;
    const onDown = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) close();
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - lastY) > 12) close();
    };
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [docked, open, close]);

  useEffect(() => () => clearTimeout(idle.current), []);

  // Swipe: left pulls it out, right pushes it back.
  const startX = useRef<number | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
    if (open) keepOpen();
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!docked || startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (dx < -14 && !open) { startX.current = null; show(); }
    else if (dx > 14 && open) { startX.current = null; close(); }
  };
  const onPointerEnd = () => { startX.current = null; };

  return (
    <aside
      ref={bar}
      className="sticky-widget"
      data-docked={docked ? "true" : undefined}
      data-open={shown ? "true" : "false"}
      aria-label="Quick contact"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
    >
      {docked && (
        <button type="button" className="sticky-widget__tab" aria-label="Show quick actions" aria-expanded={shown} onClick={show}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6" /></svg>
        </button>
      )}

      <div className="sticky-widget__items" {...(docked && !shown ? { inert: true } : {})}>
        <button type="button" className="sticky-widget__item sticky-widget__menu" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={onMenu}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <a href={reserveHref} className="sticky-widget__item sticky-widget__reserve" onClick={() => trackClick("reserve")}>
          <span>Reserve</span>
        </a>

        <a href={phone} className="sticky-widget__item" aria-label="Call us" onClick={() => trackClick("call")}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />
          </svg>
        </a>

        <a href={whatsapp} className="sticky-widget__item" aria-label="Chat on WhatsApp" onClick={() => trackClick("whatsapp")} {...external(whatsapp)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 8 19.3l-4.5 1.2Z" />
            <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8a4.5 4.5 0 0 1-2-2l.8-1-1-2L9 8.5Z" />
          </svg>
        </a>

        <a href={email} className="sticky-widget__item" aria-label="Email us" onClick={() => trackClick("email")}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
            <path d="M3.5 7l8.5 6 8.5-6" />
          </svg>
        </a>
      </div>
    </aside>
  );
}
