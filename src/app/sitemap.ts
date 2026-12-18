import type { MetadataRoute } from "next";
import { seasons, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Add each new page here as it is built (resort pages, experiences, journal...).
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...seasons.map((s) => ({
      url: `${site.url}/seasons/${s.id}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
