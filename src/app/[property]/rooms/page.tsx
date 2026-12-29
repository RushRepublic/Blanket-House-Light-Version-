import type { Metadata } from "next";
import RoomsPage from "@/properties/_core/pages/RoomsPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "rooms");
  return pageMetadata(property, "rooms", property.content.rooms!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <RoomsPage property={await propertyFrom(params, "rooms")} />;
}
