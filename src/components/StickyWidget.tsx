"use client";

import { site } from "@/content/site";
import { trackClick } from "@/lib/track";

// Slim bar pinned to the right edge of every page: menu, reserve, call, WhatsApp, email.
// Contact values in site.ts are still "[placeholders]" until the client supplies them; until then
// each icon falls back to the booking form instead of producing a dead tel:/mailto: link.
const isReal = (v: string) => v.trim() !== "" && !v.trim().startsWith("[");
const digits = (v: string) => v.replace(/[^\d+]/g, "");

type Props = { menuOpen: boolean; onMenu: () => void; reserveHref: string };

export default function StickyWidget({ menuOpen, onMenu, reserveHref }: Props) {
  const phone = isReal(site.phone) ? `tel:${digits(site.phone)}` : reserveHref;
  const whatsapp = isReal(site.whatsapp) ? `https://wa.me/${digits(site.whatsapp).replace(/^\+/, "")}` : reserveHref;
  const email = isReal(site.email) ? `mailto:${site.email}` : reserveHref;
  const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

  return (
    <aside className="sticky-widget" aria-label="Quick contact">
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
    </aside>
  );
}
