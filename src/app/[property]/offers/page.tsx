import type { Metadata } from "next";
import OffersPage from "@/properties/_core/pages/OffersPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "offers");
  return pageMetadata(property, "offers", property.content.offers!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <OffersPage property={await propertyFrom(params, "offers")} />;
}
