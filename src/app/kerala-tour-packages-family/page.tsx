import type { Metadata } from "next";
import OffersView from "@/components/OffersView";
import { offerPages } from "@/content/offerPages";

const page = offerPages.find((p) => p.slug === "kerala-tour-packages-family")!;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: { canonical: page.path },
  openGraph: { title: page.metaTitle, description: page.metaDescription, url: page.path },
};

export default function Page() {
  return <OffersView slug={page.slug} />;
}
