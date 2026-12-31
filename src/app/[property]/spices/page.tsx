import type { Metadata } from "next";
import DocPage from "@/properties/_core/pages/DocPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "spices");
  return pageMetadata(property, "spices", property.content.spices!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <DocPage property={await propertyFrom(params, "spices")} pageKey="spices" />;
}
