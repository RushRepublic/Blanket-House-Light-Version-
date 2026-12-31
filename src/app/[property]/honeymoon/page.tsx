import type { Metadata } from "next";
import ThemePage from "@/properties/_core/pages/ThemePage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "honeymoon");
  return pageMetadata(property, "honeymoon", property.content.honeymoon!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <ThemePage property={await propertyFrom(params, "honeymoon")} pageKey="honeymoon" />;
}
