import type { Metadata } from "next";
import HomePage from "@/properties/_core/pages/HomePage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params);
  return pageMetadata(property, "home", property.content.home.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <HomePage property={await propertyFrom(params)} />;
}
