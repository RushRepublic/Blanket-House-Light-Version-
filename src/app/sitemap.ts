import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { destinationList } from "@/content/destinations";

export default function sitemap(): MetadataRoute.Sitemap {
  // Add each new page here as it is built (resort pages, experiences, journal...).
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/careers`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
    ...destinationList.flatMap((d) => d.seasons.map((s) => ({
      url: `${site.url}${d.basePath}/${s.id}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    }))),
  ];
}
