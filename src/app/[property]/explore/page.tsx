import type { Metadata } from "next";
import ExplorePage from "@/properties/_core/pages/ExplorePage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "explore");
  return pageMetadata(property, "explore", property.content.explore!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <ExplorePage property={await propertyFrom(params, "explore")} />;
}
