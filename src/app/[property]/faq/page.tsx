import type { Metadata } from "next";
import FaqPage from "@/properties/_core/pages/FaqPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "faq");
  return pageMetadata(property, "faq", property.content.faq!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <FaqPage property={await propertyFrom(params, "faq")} />;
}
