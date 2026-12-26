import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

// Public identifiers (not secrets). Override with NEXT_PUBLIC_SANITY_* on the host if the project changes,
// for example after the Sanity project is moved to the client's own account.
export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "y5o2okm4",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2025-01-01",
};

export const sanityClient = createClient({ ...sanityConfig, useCdn: true });

// Cached for 5 minutes, so a newly published post appears on the site within a few minutes
// without a redeploy.
export const REVALIDATE_SECONDS = 300;

// Never let a Sanity outage or an empty dataset break the build or a page.
export async function sanityFetch<T>(query: string, params: Record<string, unknown> = {}, fallback: T): Promise<T> {
  try {
    return await sanityClient.fetch<T>(query, params, { next: { revalidate: REVALIDATE_SECONDS } });
  } catch (error) {
    console.error("Sanity fetch failed:", error);
    return fallback;
  }
}

const builder = createImageUrlBuilder(sanityConfig);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const imageUrl = (source: any) => builder.image(source);
