import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SightPageView from "@/properties/_core/pages/SightPage";
import { properties } from "@/properties/_core/registry";
import { propertyFrom } from "@/properties/_core/route";
import { propertyPath } from "@/properties/_core/paths";

type Params = { params: Promise<{ property: string; sight: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return properties.flatMap((p) => (p.content.explore?.attractions ?? []).filter((a) => a.slug && a.page).map((a) => ({ property: p.slug, sight: a.slug! })));
}

async function load({ params }: Params) {
  const { property: slug, sight } = await params;
  const property = await propertyFrom(Promise.resolve({ property: slug }), "explore");
  const attractions = property.content.explore!.attractions;
  const index = attractions.findIndex((a) => a.slug === sight && a.page);
  if (index < 0) notFound();
  return { property, attractions, index };
}

export async function generateMetadata(args: Params): Promise<Metadata> {
  const { property, attractions, index } = await load(args);
  const a = attractions[index];
  const title = `${a.page!.title ?? a.name} | ${property.name}`;
  const description = a.page!.description || a.body;
  const url = `${propertyPath(property, "explore")}/${a.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", locale: "en_IN", url, siteName: property.name, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Page(args: Params) {
  const { property, attractions, index } = await load(args);
  return <SightPageView property={property} attractions={attractions} index={index} />;
}
