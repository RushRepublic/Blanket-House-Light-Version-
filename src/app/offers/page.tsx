import type { Metadata } from "next";
import OffersView from "@/components/OffersView";
import { offersIndex } from "@/content/offerPages";

export const metadata: Metadata = {
  title: offersIndex.metaTitle,
  description: offersIndex.metaDescription,
  alternates: { canonical: offersIndex.path },
  openGraph: { title: offersIndex.metaTitle, description: offersIndex.metaDescription, url: offersIndex.path },
};

export default function OffersPage() {
  return <OffersView />;
}
