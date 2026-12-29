import type { Metadata } from "next";
import GalleryPage from "@/properties/_core/pages/GalleryPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "gallery");
  return pageMetadata(property, "gallery", property.content.gallery!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <GalleryPage property={await propertyFrom(params, "gallery")} />;
}
