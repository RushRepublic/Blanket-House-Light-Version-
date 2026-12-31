import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoryPage from "@/properties/_core/pages/StoryPage";
import { properties } from "@/properties/_core/registry";
import { propertyFrom } from "@/properties/_core/route";
import { propertyPath } from "@/properties/_core/paths";

type Params = { params: Promise<{ property: string; story: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return properties.flatMap((p) => (p.content.stories?.stories ?? []).map((s) => ({ property: p.slug, story: s.slug })));
}

async function load({ params }: Params) {
  const { property: slug, story } = await params;
  const property = await propertyFrom(Promise.resolve({ property: slug }), "stories");
  const all = property.content.stories!.stories;
  const index = all.findIndex((s) => s.slug === story);
  if (index < 0) notFound();
  const others = all.filter((_, i) => i !== index);
  return { property, story: all[index], more: [...others.slice(index), ...others.slice(0, index)].slice(0, 3) };
}

export async function generateMetadata(args: Params): Promise<Metadata> {
  const { property, story } = await load(args);
  const title = `${story.title} | ${property.name}`;
  const url = `${propertyPath(property, "stories")}/${story.slug}`;
  return {
    title: { absolute: title },
    description: story.description,
    alternates: { canonical: url },
    openGraph: { type: "article", locale: "en_IN", url, siteName: property.name, title, description: story.description },
    twitter: { card: "summary_large_image", title, description: story.description },
  };
}

export default async function Page(args: Params) {
  const { property, story, more } = await load(args);
  return <StoryPage property={property} story={story} more={more} />;
}
