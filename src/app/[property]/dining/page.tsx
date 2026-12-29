import type { Metadata } from "next";
import DiningPage from "@/properties/_core/pages/DiningPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "dining");
  return pageMetadata(property, "dining", property.content.dining!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <DiningPage property={await propertyFrom(params, "dining")} />;
}
