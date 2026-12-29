import type { Metadata } from "next";
import FacilitiesPage from "@/properties/_core/pages/FacilitiesPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "facilities");
  return pageMetadata(property, "facilities", property.content.facilities!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <FacilitiesPage property={await propertyFrom(params, "facilities")} />;
}
