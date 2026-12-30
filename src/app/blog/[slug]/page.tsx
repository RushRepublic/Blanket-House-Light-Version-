import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import PostBody from "@/components/PostBody";
import { getPublishedPost, getPublishedPosts } from "@backend/posts";
import { formatDate } from "@backend/shared";
import { site } from "@/content/site";

// Each post is built the first time it is opened, then cached for a minute. Saving it in the admin refreshes it at once.
export const revalidate = 60;
export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Story not found" };
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const image = post.coverUrl;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title, description, url: `/blog/${post.slug}`, publishedTime: post.publishedAt ?? undefined, images: image ? [{ url: image, alt: post.coverAlt || post.title }] : undefined },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();

  const more = (await getPublishedPosts(4)).filter((p) => p.slug !== post.slug).slice(0, 3);
  const image = post.coverUrl;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.seoDescription || post.excerpt,
      datePublished: post.publishedAt,
      image: image ? `${site.url}${image}` : undefined,
      mainEntityOfPage: `${site.url}/blog/${post.slug}`,
      author: { "@type": "Organization", name: "Blanket Hotels & Resorts" },
      publisher: { "@type": "Organization", name: "Blanket Hotels & Resorts" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: `${site.url}/blog/${post.slug}` },
      ],
    },
  ];

  const words = post.body.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main" className="bpx">
        <header className="bpx-hero" data-pp-no-hero>
          <div className="bpx-hero__inner">
            <nav className="bpx-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/blog">Blog</Link> <span aria-hidden="true">/</span> <span>{post.category}</span>
            </nav>
            <p className="bpx-chip">{post.category}</p>
            <h1 className="bpx-title">{post.title}</h1>
            <p className="bpx-meta">
              {post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>}
              <span aria-hidden="true"> · </span>
              <span>{minutes} min read</span>
            </p>
          </div>
        </header>

        {image && (
          <figure className="bpx-cover">
            <Image src={image} alt={post.coverAlt || post.title} fill sizes="(max-width: 1100px) 94vw, 1100px" unoptimized priority />
          </figure>
        )}

        <article className="bpx-article">
          <p className="bpx-lead">{post.excerpt}</p>
          <PostBody html={post.body} />

          <aside className="bpx-cta" aria-label="Plan your stay">
            <div>
              <h2 className="bpx-cta__title">Stay with us in the hills</h2>
              <p className="bpx-cta__text">Tell us your dates and we will help you plan a stay in Munnar or Thekkady.</p>
            </div>
            <Link href="/#book" className="btn btn--gold">Plan my stay</Link>
          </aside>

          <p className="bp-article__back">
            <Link href="/blog" className="text-link">Back to all stories</Link>
          </p>
        </article>

        {more.length > 0 && (
          <section className="wrap bpx-more" aria-labelledby="bp-more-title">
            <h2 id="bp-more-title" className="bpx-more__h">More stories</h2>
            <ul className="bpx-more__list">
              {more.map((p) => (
                <li key={p.id}>
                  <Link href={`/blog/${p.slug}`} className="bpx-card">
                    <span className="bpx-card__frame">
                      {p.coverThumbUrl && <Image src={p.coverThumbUrl} alt={p.coverAlt || p.title} fill sizes="(max-width: 800px) 92vw, 33vw" unoptimized />}
                    </span>
                    <span className="bp__meta">{p.category}</span>
                    <span className="bpx-card__title">{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
