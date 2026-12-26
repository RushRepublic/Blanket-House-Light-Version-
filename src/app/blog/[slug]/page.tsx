import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import PostBody from "@/components/PostBody";
import { coverPosition, coverUrl, formatDate, getPost, getPostSlugs, getPosts } from "@/lib/blog";
import { site } from "@/content/site";

// New posts are rendered the first time they are opened, then cached, so publishing in Sanity never needs a redeploy.
export const revalidate = 300; // seconds (Next needs a literal here)
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getPostSlugs()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Story not found" };
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const image = coverUrl(post.cover, 1200);
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title, description, url: `/blog/${post.slug}`, publishedTime: post.publishedAt, images: image ? [{ url: image, alt: post.cover?.alt ?? post.title }] : undefined },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const more = (await getPosts(4)).filter((p) => p.slug !== post.slug).slice(0, 3);
  const image = coverUrl(post.cover, 1600);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.seoDescription || post.excerpt,
      datePublished: post.publishedAt,
      image: image || undefined,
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

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main" className="xp">
        <article className="wrap bp-article">
          <nav className="xp__crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/blog">Blog</Link> <span aria-hidden="true">/</span> <span>{post.category}</span>
          </nav>
          <header className="bp-article__head">
            <p className="bp__meta">
              <span>{post.category}</span> · <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </p>
            <h1 className="season-modal__title">{post.title}</h1>
            <p className="season-modal__intro">{post.excerpt}</p>
          </header>

          {image && (
            <figure className="bp-article__cover">
              <Image
                src={image}
                alt={post.cover?.alt ?? post.title}
                fill
                sizes="(max-width: 1100px) 94vw, 1100px"
                quality={80}
                priority
                placeholder={post.cover?.asset?.metadata?.lqip ? "blur" : "empty"}
                blurDataURL={post.cover?.asset?.metadata?.lqip}
                style={{ objectPosition: coverPosition(post.cover) }}
              />
            </figure>
          )}

          <PostBody value={post.body} />

          <p className="bp-article__back">
            <Link href="/blog" className="text-link">
              Back to all stories
            </Link>
          </p>
        </article>

        {more.length > 0 && (
          <section className="wrap bp-more" aria-labelledby="bp-more-title">
            <h2 id="bp-more-title" className="jv-h2">More stories</h2>
            <ul className="bp-more__list">
              {more.map((p) => (
                <li key={p._id}>
                  <Link href={`/blog/${p.slug}`}>
                    <span className="bp__meta">{p.category}</span>
                    <span className="bp-more__title">{p.title}</span>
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
