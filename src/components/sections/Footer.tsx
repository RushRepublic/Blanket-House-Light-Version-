"use client";

import { usePathname } from "next/navigation";
import Logo from "../Logo";
import SocialIcon from "../SocialIcon";
import { footerColumns, site } from "@/content/site";

export default function Footer() {
  // Same reasoning as Header's toHome: a bare "#id" href only resolves on the homepage itself.
  const pathname = usePathname();
  const toHome = (href: string) => (href.startsWith("#") && pathname !== "/" ? `/${href}` : href);

  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <Logo className="logo--light" />
          <p>{site.tagline}.</p>
          <address className="placeholder">{site.address}</address>
        </div>
        {footerColumns.map((col) => (
          <nav key={col.title} className="footer__col" aria-label={col.title}>
            <p className="footer__title">{col.title}</p>
            <ul className={col.title === "Follow" ? "footer__social" : undefined}>
              {col.links.map((l) => (
                <li key={l.label}>
                  {col.title === "Follow" ? (
                    <a href={toHome(l.href)} aria-label={l.label} title={l.label}>
                      <SocialIcon name={l.label} />
                    </a>
                  ) : (
                    <a href={toHome(l.href)}>{l.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="wrap footer__legal">
        <span>© {new Date().getFullYear()} Blanket Hotels &amp; Resorts</span>
        <span className="footer__legal-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Accessibility</a>
        </span>
      </div>
    </footer>
  );
}
