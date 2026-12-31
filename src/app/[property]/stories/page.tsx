import type { Metadata } from "next";
import StoriesPage from "@/properties/_core/pages/StoriesPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "stories");
  return pageMetadata(property, "stories", property.content.stories!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <StoriesPage property={await propertyFrom(params, "stories")} />;
}
