import type { Metadata } from "next";
import ActivitiesPage from "@/properties/_core/pages/ActivitiesPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "activities");
  return pageMetadata(property, "activities", property.content.activities!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <ActivitiesPage property={await propertyFrom(params, "activities")} />;
}
