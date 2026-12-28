import { revalidatePath } from "next/cache";

// The one place the backend touches Next.js: after a post changes, the pages that show posts are
// refreshed at once, so edits go live straight away.
export function refreshSite(slugs: string[]) {
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  for (const s of new Set(slugs.filter(Boolean))) revalidatePath(`/blog/${s}`);
}
