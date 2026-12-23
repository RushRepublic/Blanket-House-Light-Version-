import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExperiencesView from "@/components/ExperiencesView";
import { experiencePages } from "@/content/experiencePages";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(experiencePages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const seo = experiencePages[slug];
  if (!seo) return {};
  const path = `/experiences/${slug}`;
  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    alternates: { canonical: path },
    openGraph: { title: seo.metaTitle, description: seo.metaDescription, url: path },
  };
}

// No separate page design: /experiences/<slug> is the experiences list with that filter switched on.
export default async function ExperienceFilterPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  if (!experiencePages[slug]) notFound();
  return <ExperiencesView slug={slug} />;
}
