import type { Metadata } from "next";
import ReviewsPage from "@/properties/_core/pages/ReviewsPage";
import { propertyFrom, type PropertyParams } from "@/properties/_core/route";
import { pageMetadata } from "@/properties/_core/seo";

export async function generateMetadata({ params }: PropertyParams): Promise<Metadata> {
  const property = await propertyFrom(params, "reviews");
  return pageMetadata(property, "reviews", property.content.reviews!.seo);
}

export default async function Page({ params }: PropertyParams) {
  return <ReviewsPage property={await propertyFrom(params, "reviews")} />;
}
