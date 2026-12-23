import type { Metadata } from "next";
import ExperiencesView from "@/components/ExperiencesView";
import { experiencesIndex as seo } from "@/content/experiencePages";

export const metadata: Metadata = {
  title: seo.metaTitle,
  description: seo.metaDescription,
  alternates: { canonical: seo.path },
  openGraph: { title: seo.metaTitle, description: seo.metaDescription, url: seo.path },
};

export default function ExperiencesPage() {
  return <ExperiencesView />;
}
