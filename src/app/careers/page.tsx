import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import CareersForm from "@/components/CareersForm";
import { img } from "@/content/images";
import { site, stays } from "@/content/site";

export const metadata: Metadata = {
  title: "Careers",
  description: "Build a career in hospitality in the hills and forests of Kerala. Enquire about opportunities at Blanket Hotels & Resorts in Munnar and Thekkady.",
  alternates: { canonical: "/careers" },
  openGraph: { title: "Careers at Blanket Hotels & Resorts", url: "/careers" },
};

const isReal = (v: string) => !v.trim().startsWith("[");

const reasons = [
  { title: "Work somewhere extraordinary", text: "Our resorts sit in tea hills, river valleys and forest. Your workplace is the landscape guests travel to see." },
  { title: "Grow with local roots", text: "We are rooted in Kerala's communities, and we value people who know the land, the food and the stories." },
  { title: "Learn the craft of hospitality", text: "From the kitchen to the spa to nature guiding, you will learn from people who care about doing it well." },
];

export default function CareersPage() {
  return (
    <>
      <Header />
      <main id="main" className="careers">
        <div className="careers__hero">
          <Image src={img.introHilltopAerial} alt="Aerial view of a Blanket resort among the green hills" fill sizes="100vw" placeholder="blur" priority />
        </div>

        <div className="wrap careers__intro">
          <p className="eyebrow eyebrow--gold">Careers</p>
          <h1 className="season-modal__title">Build your career in the hills</h1>
          <p className="season-modal__intro">
            Blanket Hotels &amp; Resorts is always glad to meet warm, curious people who love looking after others.
            Tell us about yourself below and we will keep your details in mind for current and future roles.
          </p>
        </div>

        <section className="wrap careers__reasons" aria-label="Why work with us">
          {reasons.map((r) => (
            <article key={r.title}>
              <h2 className="careers__h3">{r.title}</h2>
              <p>{r.text}</p>
            </article>
          ))}
        </section>

        <section className="wrap careers__main" aria-labelledby="careers-enquiry-title">
          <div className="careers__form-wrap">
            <p className="eyebrow eyebrow--gold">Enquire</p>
            <h2 id="careers-enquiry-title" className="careers__h2">Send us your details</h2>
            <CareersForm />
          </div>

          <aside className="careers__contact" aria-label="Contact details">
            <p className="eyebrow eyebrow--gold">Contact us</p>
            <h2 className="careers__h2">Prefer to talk first?</h2>
            <dl className="careers__rows">
              <div>
                <dt>Email</dt>
                <dd>{isReal(site.careersEmail) ? <a href={`mailto:${site.careersEmail}`}>{site.careersEmail}</a> : <span className="placeholder">{site.careersEmail}</span>}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{isReal(site.careersPhone) ? <a href={`tel:${site.careersPhone.replace(/[^\d+]/g, "")}`}>{site.careersPhone}</a> : <span className="placeholder">{site.careersPhone}</span>}</dd>
              </div>
              <div>
                <dt>Our resorts</dt>
                <dd>
                  <ul>
                    {stays.map((s) => <li key={s.slug}>{s.name}, {s.location}</li>)}
                  </ul>
                </dd>
              </div>
            </dl>
            <Link href="/" className="btn careers__back">Back to home</Link>
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}
