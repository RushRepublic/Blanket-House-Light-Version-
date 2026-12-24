import type { Metadata } from "next";
import PackagesView from "@/components/PackagesView";
import { journeyPage, packagesByTag } from "@/content/journeyPackages";

export const metadata: Metadata = {
  title: journeyPage.metaTitle,
  description: journeyPage.metaDescription,
  alternates: { canonical: journeyPage.path },
  openGraph: { title: journeyPage.metaTitle, description: journeyPage.metaDescription, url: journeyPage.path },
};

export default function JourneysPage() {
  return <PackagesView crumbs={[{ label: journeyPage.keyword }]} h1={journeyPage.h1} intro={journeyPage.intro} heading={journeyPage.packagesHeading} packages={packagesByTag("journey")} />;
}
