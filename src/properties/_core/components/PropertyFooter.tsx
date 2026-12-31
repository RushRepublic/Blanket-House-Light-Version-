import Link from "next/link";
import Logo from "@/components/Logo";
import SocialIcon from "@/components/SocialIcon";
import { propertyPath } from "../paths";
import { getProperty, menuLinks } from "../registry";

const digits = (v: string) => v.replace(/[^\d+]/g, "");

/** Looks the resort up itself from its slug, so it never shares objects with the (client) header. */
export default function PropertyFooter({ slug }: { slug: string }) {
  const property = getProperty(slug);
  if (!property) return null;
  const links = menuLinks(property).filter((l) => l.page !== "home");
  const c = property.contact;
  return (
    <footer className="footer pp-footer">
      <div className="wrap footer__grid pp-footer__grid">
        <div className="footer__brand">
          <Logo className="logo--light" />
          <p>{property.name}</p>
          <address>
            {c.address.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </address>
          {c.mapUrl && (
            <a className="text-link" href={c.mapUrl} target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
          )}
        </div>

        <nav className="footer__col" aria-label={`${property.shortName} pages`}>
          <p className="footer__title">Explore</p>
          <ul>
            <li><Link href={propertyPath(property)}>Home</Link></li>
            {links.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        {property.footerRooms && (
          <nav className="footer__col" aria-label="Rooms">
            <p className="footer__title">Stay</p>
            <ul>
              {property.footerRooms.map((r) => (
                <li key={r.href}><Link href={r.href}>{r.label}</Link></li>
              ))}
            </ul>
          </nav>
        )}

        <div className="footer__col">
          <p className="footer__title">Reservations</p>
          <ul>
            {c.phones.map((p) => (
              <li key={p}><a href={`tel:${digits(p)}`}>{p}</a></li>
            ))}
            <li><a href={`mailto:${c.email}`}>{c.email}</a></li>
            <li><a href={`https://wa.me/${digits(c.whatsapp).replace(/^\+/, "")}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          </ul>
        </div>

        <nav className="footer__col" aria-label="Follow">
          <p className="footer__title">Follow</p>
          <ul className="footer__social">
            {property.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} title={s.label} target="_blank" rel="noopener noreferrer">
                  <SocialIcon name={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="wrap footer__legal">
        <span>
          © {new Date().getFullYear()} {property.name}. Part of <Link href="/">Blanket Hotels &amp; Resorts</Link>
        </span>
        <span className="footer__legal-links">
          <Link href="/blog">Journal</Link>
          <Link href="/careers">Careers</Link>
          {property.content.privacy && <Link href={propertyPath(property, "privacy")}>Privacy Policy</Link>}
        </span>
      </div>
    </footer>
  );
}
