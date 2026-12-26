import { imageUrl, sanityFetch } from "./sanity";

export type SanityImage = {
  asset?: { _id?: string; url?: string; metadata?: { lqip?: string; dimensions?: { width: number; height: number } } };
  hotspot?: { x: number; y: number };
  crop?: { top: number; bottom: number; left: number; right: number };
  alt?: string;
};

export type PostSummary = {
  _id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  cover: SanityImage;
};

export type Post = PostSummary & {
  seoTitle?: string;
  seoDescription?: string;
  body: unknown[];
};

const imageFields = `{ asset->{ _id, url, metadata { lqip, dimensions } }, hotspot, crop, alt }`;
const summaryFields = `_id, title, "slug": slug.current, category, excerpt, publishedAt, cover${imageFields}`;
const visible = `_type == "post" && defined(slug.current) && publishedAt <= now()`;

export const getPosts = (limit?: number) =>
  sanityFetch<PostSummary[]>(`*[${visible}] | order(publishedAt desc)${limit ? `[0...${limit}]` : ""}{ ${summaryFields} }`, {}, []);

export const getPost = (slug: string) =>
  sanityFetch<Post | null>(`*[${visible} && slug.current == $slug][0]{ ${summaryFields}, seoTitle, seoDescription, body[]{ ..., _type == "image" => { ..., asset->{ _id, url, metadata { lqip, dimensions } } } } }`, { slug }, null);

export const getPostSlugs = () => sanityFetch<{ slug: string; publishedAt: string }[]>(`*[${visible}]{ "slug": slug.current, publishedAt }`, {}, []);

// A sized, hotspot-aware image address for next/image.
export const coverUrl = (cover: SanityImage, width = 1600) => (cover?.asset ? imageUrl(cover).width(width).fit("max").auto("format").url() : "");
export const coverPosition = (cover: SanityImage) => (cover?.hotspot ? `${Math.round(cover.hotspot.x * 100)}% ${Math.round(cover.hotspot.y * 100)}%` : "50% 50%");

export const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
