"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import StickyWidget from "@/components/StickyWidget";
import SocialIcon from "@/components/SocialIcon";
import { lockScroll } from "@/components/SmoothScroll";
import { useHeaderScroll } from "@/components/useHeaderScroll";
import { trackClick } from "@/lib/track";
import { propertyPath } from "../paths";
import type { Property } from "../types";

type Props = { property: Pick<Property, "slug" | "name" | "shortName" | "place" | "bookingUrl" | "contact" | "social">; links: { label: string; href: string }[] };

// The menu bar of a resort: same look as the brand header, but every link stays inside this resort,
// with a way back to the brand site. The drawer on the left holds the full menu.
export default function PropertyHeader({ property, links }: Props) {
  const pathname = usePathname();
  const { scrolled, solid, hidden } = useHeaderScroll();
  const [open, setOpen] = useState(false);
  const home = propertyPath(property);
  const contactHref = `${home}/contact`;
  const bookHref = property.bookingUrl ?? contactHref;
  const external = bookHref.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

  const close = useCallback(() => setOpen(false), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);
  useEffect(() => {
    lockScroll(open);
    // When the drawer closes, don't leave keyboard focus on a link inside it (it is hidden from assistive tech).
    if (!open) {
      const active = document.activeElement as HTMLElement | null;
      if (active?.closest("#property-menu")) active.blur();
    }
  }, [open]);
  useEffect(() => {
    close();
  }, [pathname, close]);

  const state = ["site-header", "pp-header", scrolled ? "is-scrolled" : "", solid ? "is-solid" : "", hidden && !open ? "is-hidden" : "", open ? "is-menu-open" : ""].join(" ");
  const isCurrent = (href: string) => pathname === href;

  return (
    <>
      <StickyWidget
        menuOpen={open}
        onMenu={() => setOpen((o) => !o)}
        reserveHref={bookHref}
        contact={{ phone: property.contact.phones[0], whatsapp: property.contact.whatsapp, email: property.contact.email }}
      />
      <header className={state}>
        <div className="site-header__inner">
          <button type="button" className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="property-menu" onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
          </button>

          <Link href={home} className="site-header__logo pp-header__brand" aria-label={`${property.name}, home`}>
            <Logo />
            <span className="pp-header__name">
              {property.shortName} <i>{property.place}</i>
            </span>
          </Link>

          <div className="site-header__actions">
            <Link href={contactHref} className="text-link site-header__enquire">
              Enquire
            </Link>
            <a href={bookHref} className="btn btn--gold btn--sm" onClick={() => trackClick("reserve")} {...external}>
              Book&nbsp;<span className="hide-sm">now</span>
            </a>
          </div>
        </div>
      </header>

      <div className={`menu-scrim ${open ? "is-open" : ""}`} onClick={close} aria-hidden="true" />
      <div id="property-menu" data-lenis-prevent className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav aria-label={`${property.shortName} menu`}>
          <ul className="mobile-menu__list">
            <li>
              <Link className="mobile-menu__row pp-menu__mother" href="/" onClick={close}>
                <span>← Blanket Hotels &amp; Resorts</span>
              </Link>
            </li>
            <li>
              <Link className="mobile-menu__row" href={home} aria-current={isCurrent(home) ? "page" : undefined} onClick={close}>
                <span>{property.shortName} home</span>
              </Link>
            </li>
            {links.map((l) => (
              <li key={l.href}>
                <Link className="mobile-menu__row" href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined} onClick={close}>
                  <span>{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__foot">
          <ul className="mobile-menu__social" aria-label="Follow us">
            {property.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                  <SocialIcon name={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
