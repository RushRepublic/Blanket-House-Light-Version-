import type { Metadata } from "next";
import DocPage from "@/properties/_core/pages/DocPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "yoga");
  return pageMetadata(property, "yoga", property.content.yoga!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <DocPage property={await propertyFrom(params, "yoga")} pageKey="yoga" />;
}
