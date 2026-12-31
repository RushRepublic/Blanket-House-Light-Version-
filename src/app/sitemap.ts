import type { MetadataRoute } from "next";
import { site, experiences } from "@/content/site";
import { getPublishedPosts } from "@backend/posts";
import { offerPages } from "@/content/offerPages";
import { destinationList } from "@/content/destinations";
import { propertyPaths, properties } from "@/properties/_core/registry";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  // Add each new page here as it is built (resort pages, experiences, journal...).
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/careers`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
    { url: `${site.url}/best-time-to-visit-kerala`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.updatedAt), changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${site.url}/offers`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    ...offerPages.map((o) => ({ url: `${site.url}${o.path}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${site.url}/experiences`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    ...experiences.filter((e) => e.slug).map((e) => ({
      url: `${site.url}/experiences/${e.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...propertyPaths().map((path) => ({ url: `${site.url}${path}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...properties.flatMap((p) => (p.content.explore?.attractions ?? []).filter((a) => a.slug && a.page).map((a) => ({
      url: `${site.url}/${p.slug}/explore/${a.slug}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    }))),
    ...destinationList.flatMap((d) => d.seasons.map((s) => ({
      url: `${site.url}${d.basePath}/${s.id}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    }))),
  ];
}
