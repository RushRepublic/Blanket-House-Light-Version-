import type { Metadata } from "next";
import WellnessPage from "@/properties/_core/pages/WellnessPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "wellness");
  return pageMetadata(property, "wellness", property.content.wellness!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <WellnessPage property={await propertyFrom(params, "wellness")} />;
}
