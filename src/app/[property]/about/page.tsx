import type { Metadata } from "next";
import AboutPage from "@/properties/_core/pages/AboutPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "about");
  return pageMetadata(property, "about", property.content.about!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <AboutPage property={await propertyFrom(params, "about")} />;
}
