import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeasonMonthPage, { findMonthIndex } from "@/components/SeasonMonthPage";
import { destinations } from "@/content/destinations";

type Params = { slug: string };
const place = "thekkady" as const;

export function generateStaticParams() {
  return destinations[place].seasons.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const index = findMonthIndex(place, slug);
  if (index === -1) return {};
  const season = destinations[place].seasons[index];
  const path = `${destinations[place].basePath}/${season.id}`;
  return {
    title: season.title,
    description: season.summary,
    alternates: { canonical: path },
    openGraph: { title: season.title, description: season.summary, url: path },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  if (findMonthIndex(place, slug) === -1) notFound();
  return <SeasonMonthPage place={place} slug={slug} />;
}
