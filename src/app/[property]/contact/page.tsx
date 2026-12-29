import type { Metadata } from "next";
import ContactPage from "@/properties/_core/pages/ContactPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "contact");
  return pageMetadata(property, "contact", property.content.contact.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <ContactPage property={await propertyFrom(params, "contact")} />;
}
