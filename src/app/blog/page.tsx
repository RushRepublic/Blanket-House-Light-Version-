import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import { coverPosition, coverUrl, formatDate, getPosts } from "@/lib/blog";
import { site } from "@/content/site";

export const revalidate = 300; // seconds (Next needs a literal here)

const title = "Blog: stories and travel guides from Munnar and Thekkady";
const description = "Travel stories, seasonal guides and tips from the tea hills of Munnar and the forests of Thekkady, from Blanket Hotels & Resorts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
    ],
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main" className="xp xf">
        <div className="wrap xf__head jv-head">
          <nav className="xp__crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Blog</span>
          </nav>
          <h1 className="season-modal__title">Stories from the hills and the forest</h1>
          <div className="jv-head__side">
            <p className="season-modal__intro">{description}</p>
          </div>
        </div>

        <div className="wrap xf__body">
          {posts.length === 0 ? (
            <p className="xf__empty">Stories are on the way. Please check back soon.</p>
          ) : (
            <ul className="xf__grid" style={{ marginTop: "clamp(24px, 3vw, 40px)" }}>
              {posts.map((p, i) => (
                <li key={p._id} className="xf-card">
                  <Link href={`/blog/${p.slug}`} className="xf-card__link">
                    <span className="story-card__frame xf-card__frame">
                      <Image
                        src={coverUrl(p.cover, 1200)}
                        alt={p.cover?.alt ?? p.title}
                        fill
                        sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 34vw"
                        quality={80}
                        placeholder={p.cover?.asset?.metadata?.lqip ? "blur" : "empty"}
                        blurDataURL={p.cover?.asset?.metadata?.lqip}
                        priority={i < 3}
                        style={{ objectPosition: coverPosition(p.cover) }}
                      />
                      <span className="xf-card__chip">{p.category}</span>
                    </span>
                    <span className="xf-card__body">
                      <time className="bp__date" dateTime={p.publishedAt}>{formatDate(p.publishedAt)}</time>
                      <h2 className="xf-card__title">{p.title}</h2>
                      <p className="xf-card__text">{p.excerpt}</p>
                      <span className="text-link">Read the story</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
