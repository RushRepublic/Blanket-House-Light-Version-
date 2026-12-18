import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import { monthFaqs, monthGuideDetails, monthImages, monthNames, seasons } from "@/content/site";

type Params = { slug: string };

function findIndex(slug: string) {
  return seasons.findIndex((s) => s.id === slug);
}

export function generateStaticParams() {
  return seasons.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const index = findIndex(slug);
  if (index === -1) return {};
  const season = seasons[index];
  return {
    title: season.title,
    description: season.summary,
    alternates: { canonical: `/seasons/${season.id}` },
    openGraph: { title: season.title, description: season.summary, url: `/seasons/${season.id}` },
  };
}

export default async function SeasonMonthPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = findIndex(slug);
  if (index === -1) notFound();

  const season = seasons[index];
  const fullGuide = monthGuideDetails[index];
  const faqs = monthFaqs[index];
  const monthImage = monthImages[index];
  const monthName = monthNames[index];
  const prevIndex = (index + 11) % 12;
  const nextIndex = (index + 1) % 12;
  const prevSeason = seasons[prevIndex];
  const nextSeason = seasons[nextIndex];

  return (
    <>
      <Header />
      <main id="main" className="season-page">
        <div className="season-page__hero">
          <Image src={monthImage.image} alt={monthImage.alt} fill sizes="100vw" placeholder="blur" priority />
        </div>

        <nav className="wrap season-page__months" aria-label="Choose a month">
          {monthNames.map((name, i) => (
            <Link
              key={name}
              href={`/seasons/${seasons[i].id}`}
              className={`season-page__month-tab${i === index ? " is-active" : ""}`}
              aria-current={i === index ? "page" : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>

        <div className="wrap season-page__body">
          <p className="season-page__crumb">
            <Link href="/#destinations">The hills through the year</Link>
          </p>

          <p className="eyebrow eyebrow--gold">Munnar in {monthName} · {season.name}</p>
          <h1 className="season-modal__title">{season.title}</h1>
          <p className="season-modal__intro">{season.summary}</p>

          <div className="season-modal__details">
            <div>
              <p className="eyebrow eyebrow--gold">Places and seasonal highlights</p>
              <p>{season.highlights}</p>
            </div>
            <div>
              <p className="eyebrow eyebrow--gold">What to experience</p>
              <p>{season.experience}</p>
            </div>
          </div>

          <div className="season-modal__guide-grid">
            <article>
              <p className="eyebrow eyebrow--gold">Weather and conditions</p>
              <p>{fullGuide.weather}</p>
            </article>
            <article>
              <p className="eyebrow eyebrow--gold">Nature and seasonal colour</p>
              <ul>{fullGuide.nature.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
            <article>
              <p className="eyebrow eyebrow--gold">Festivals and local culture</p>
              <ul>{fullGuide.culture.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
            <article>
              <p className="eyebrow eyebrow--gold">Farms and local produce</p>
              <ul>{fullGuide.produce.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
            <article>
              <p className="eyebrow eyebrow--gold">Places to explore</p>
              <ul>{fullGuide.places.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
            <article>
              <p className="eyebrow eyebrow--gold">Things to do</p>
              <ul>{fullGuide.activities.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          </div>

          <div className="season-modal__planning">
            <div>
              <p className="eyebrow eyebrow--gold">What to wear and carry</p>
              <p>{fullGuide.planning}</p>
            </div>
            <div>
              <p className="eyebrow eyebrow--gold">Who will enjoy this month?</p>
              <p>{fullGuide.bestFor}</p>
            </div>
          </div>

          <div className="seasons__faq" aria-labelledby="season-page-faq-title">
            <p id="season-page-faq-title" className="eyebrow eyebrow--gold">Frequently asked questions</p>
            <div className="seasons__faq-list">
              {faqs.map((faq) => (
                <details key={faq.question} className="seasons__faq-item">
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="season-modal__actions">
            <Link href="/#book" className="text-link">Find your Munnar stay</Link>
            <Link href="/#experiences" className="text-link">Explore experiences</Link>
          </div>

          <div className="season-page__pager">
            <Link href={`/seasons/${prevSeason.id}`} className="season-page__pager-link">
              <span>Previous</span>
              {monthNames[prevIndex]} · {prevSeason.name}
            </Link>
            <Link href="/#destinations" className="text-link">Back to the seasonal guide</Link>
            <Link href={`/seasons/${nextSeason.id}`} className="season-page__pager-link season-page__pager-link--next">
              <span>Next</span>
              {monthNames[nextIndex]} · {nextSeason.name}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
