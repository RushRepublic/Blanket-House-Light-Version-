"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { lockScroll } from "./SmoothScroll";
import { nav, site, stays, journey, experiences } from "@/content/site";
import { offerPages } from "@/content/offerPages";
import StickyWidget from "./StickyWidget";

const byLandscape = ["Forest and wildlife", "Tea hills and plantations", "River and valley"];
const byTrip = ["Couples", "Families", "Celebrations and weddings", "Long stays"];

export default function Header() {
  // Lenis's anchor handling only matches a bare "#id" href, so that stays untouched on the
  // homepage; everywhere else (e.g. a /seasons/january page) the same link needs the leading
  // "/" or it tries to jump to an id that doesn't exist on the current page.
  const pathname = usePathname();
  const toHome = (href: string) => (href.startsWith("#") && pathname !== "/" ? `/${href}` : href);
  const [scrolled, setScrolled] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [staysOpen, setStaysOpen] = useState(false);
  const [expOpen, setExpOpen] = useState(false);
  const [offersOpen, setOffersOpen] = useState(false);
  const [preview, setPreview] = useState(0);
  const lastY = useRef(0);
  const closeTimer = useRef<number | undefined>(undefined);

  // Transparent over the hero, glass after it. Hides as soon as the visitor scrolls down and stays
  // hidden until they deliberately scroll back up (or return to the top). Tiny back-and-forth
  // movements at the end of a smooth scroll are ignored, so it never flickers back by accident.
  useEffect(() => {
    let travel = 0; // distance scrolled in the current direction
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      lastY.current = y;
      setScrolled(y > 12);
      setSolid(y > window.innerHeight * 0.75);

      if (y < 80) {
        setHidden(false);
        travel = 0;
        return;
      }
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (travel > 10) setHidden(true);
      else if (travel < -60) setHidden(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeAll = useCallback(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeAll]);

  useEffect(() => {
    lockScroll(mobileOpen);
  }, [mobileOpen]);

  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 180);
  };

  const state = [
    "site-header",
    scrolled ? "is-scrolled" : "",
    solid || megaOpen ? "is-solid" : "",
    hidden && !megaOpen && !mobileOpen ? "is-hidden" : "",
    mobileOpen ? "is-menu-open" : "",
  ].join(" ");

  return (
    <>
      <StickyWidget menuOpen={mobileOpen} onMenu={() => setMobileOpen((o) => !o)} reserveHref={toHome("#book")} />
      <header className={state}>
        <div className="site-header__inner">
          <button
            type="button"
            className="burger"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span />
            <span />
          </button>

          <a href={toHome("#top")} className="site-header__logo" aria-label="Blanket Hotels & Resorts, home" onClick={closeAll}>
            <Logo />
          </a>

          <nav className="main-nav" aria-label="Main">
            <ul>
              {nav.map((item) =>
                item.mega ? (
                  <li key={item.label} onMouseEnter={openMega} onMouseLeave={scheduleClose}>
                    <button
                      type="button"
                      className="main-nav__link"
                      aria-expanded={megaOpen}
                      aria-controls="mega-stays"
                      onClick={() => setMegaOpen((o) => !o)}
                    >
                      {item.label}
                    </button>
                  </li>
                ) : (
                  <li key={item.label}>
                    <a className="main-nav__link" href={toHome(item.href)}>
                      {item.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="site-header__actions">
            <a href={toHome("#book")} className="text-link site-header__enquire">
              Enquire
            </a>
            <a href={toHome("#book")} className="btn btn--gold btn--sm">
              Begin&nbsp;<span className="hide-sm">your stay</span>
            </a>
          </div>
        </div>

        {/* Stays mega-menu */}
        <div
          id="mega-stays"
          className={`mega ${megaOpen ? "is-open" : ""}`}
          onMouseEnter={openMega}
          onMouseLeave={scheduleClose}
          aria-hidden={!megaOpen}
          inert={!megaOpen}
        >
          <div className="mega__inner">
            <div className="mega__col">
              <p className="eyebrow">By destination</p>
              <ul>
                {stays.map((s, i) => (
                  <li key={s.slug}>
                    <a href={toHome("#stays")} className="mega__stay" onMouseEnter={() => setPreview(i)} onFocus={() => setPreview(i)} onClick={closeAll}>
                      <span className="mega__place">{s.location}</span>
                      <span className="mega__name">{s.name}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href={toHome("#stays")} className="text-link" onClick={closeAll}>
                    Explore all stays
                  </a>
                </li>
              </ul>
            </div>
            <div className="mega__col">
              <p className="eyebrow">By landscape</p>
              <ul>
                {byLandscape.map((l) => (
                  <li key={l}>
                    <a href={toHome("#stays")} onClick={closeAll}>{l}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mega__col">
              <p className="eyebrow">By trip</p>
              <ul>
                {byTrip.map((l) => (
                  <li key={l}>
                    <a href={toHome("#book")} onClick={closeAll}>{l}</a>
                  </li>
                ))}
              </ul>
            </div>
            <a href={toHome("#stays")} className="mega__feature" onClick={closeAll}>
              <span className="mega__photos">
                {stays.map((s, i) => (
                  <Image
                    key={s.slug}
                    src={s.image}
                    alt=""
                    fill
                    sizes="360px"
                    className={i === preview ? "is-active" : ""}
                  />
                ))}
              </span>
              <span className="eyebrow">Featured route</span>
              <span className="mega__feature-title">
                {journey.title}: {journey.subtitle}
              </span>
            </a>
          </div>
        </div>
      </header>

      <div className={`mega-scrim ${megaOpen ? "is-open" : ""}`} onClick={() => setMegaOpen(false)} aria-hidden="true" />

      {/* Slide-in menu drawer (opens from the left; the page stays visible behind a dim veil) */}
      <div className={`menu-scrim ${mobileOpen ? "is-open" : ""}`} onClick={closeAll} aria-hidden="true" />
      <div id="mobile-menu" className={`mobile-menu ${mobileOpen ? "is-open" : ""}`} aria-hidden={!mobileOpen} inert={!mobileOpen}>
        <nav aria-label="Menu">
          <ul className="mobile-menu__list">
            {nav.map((item) => (
              <li key={item.label}>
                {item.mega ? (
                  <>
                    <button
                      type="button"
                      className="mobile-menu__row"
                      aria-expanded={staysOpen}
                      aria-controls="mobile-menu-stays"
                      onClick={() => setStaysOpen((o) => !o)}
                    >
                      <span>{item.label}</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                    </button>
                    <ul id="mobile-menu-stays" className={`mobile-menu__sub ${staysOpen ? "is-open" : ""}`}>
                      <li>
                        <div>
                          {stays.map((s) => (
                            <a key={s.slug} href={toHome("#stays")} onClick={closeAll}>
                              {s.name}
                              <small>{s.location}</small>
                            </a>
                          ))}
                        </div>
                      </li>
                    </ul>
                  </>
                ) : item.label === "Experiences" ? (
                  <>
                    <button
                      type="button"
                      className="mobile-menu__row"
                      aria-expanded={expOpen}
                      aria-controls="mobile-menu-exp"
                      onClick={() => setExpOpen((o) => !o)}
                    >
                      <span>{item.label}</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                    </button>
                    <ul id="mobile-menu-exp" className={`mobile-menu__sub ${expOpen ? "is-open" : ""}`}>
                      <li>
                        <div>
                          <Link href="/experiences" onClick={closeAll}>
                            All experiences
                          </Link>
                          {experiences
                            .filter((x) => x.slug)
                            .map((x) => (
                              <Link key={x.slug} href={`/experiences/${x.slug}`} onClick={closeAll}>
                                {x.title}
                              </Link>
                            ))}
                        </div>
                      </li>
                    </ul>
                  </>
                ) : item.label === "Offers" ? (
                  <>
                    <button
                      type="button"
                      className="mobile-menu__row"
                      aria-expanded={offersOpen}
                      aria-controls="mobile-menu-offers"
                      onClick={() => setOffersOpen((o) => !o)}
                    >
                      <span>{item.label}</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                    </button>
                    <ul id="mobile-menu-offers" className={`mobile-menu__sub ${offersOpen ? "is-open" : ""}`}>
                      <li>
                        <div>
                          <Link href="/offers" onClick={closeAll}>
                            All offers
                          </Link>
                          {offerPages.map((o) => (
                            <Link key={o.slug} href={o.path} onClick={closeAll}>
                              {o.label}
                            </Link>
                          ))}
                        </div>
                      </li>
                    </ul>
                  </>
                ) : (
                  <a className="mobile-menu__row" href={toHome(item.href)} onClick={closeAll}>
                    <span>{item.label}</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__foot">
          <ul className="mobile-menu__social" aria-label="Follow us">
            <li><a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.8" /></svg></a></li>
            <li><a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.4-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.4l.6-3.5H14V9.2c0-.5.2-.7.7-.7Z" /></svg></a></li>
            <li><a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3.5" /><path d="M10.5 9.5v5l4.2-2.5-4.2-2.5Z" /></svg></a></li>
            <li><a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M6.5 9.5v8M6.5 6.2v.1M10.5 17.5v-8M10.5 12.5c0-1.8 1.2-3 2.8-3s2.7 1.1 2.7 3v5" /></svg></a></li>
          </ul>
        </div>
      </div>
    </>
  );
}
