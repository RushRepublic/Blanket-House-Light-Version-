import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OfferPage from "@/properties/_core/pages/OfferPage";
import { properties } from "@/properties/_core/registry";
import { propertyFrom } from "@/properties/_core/route";
import { propertyPath } from "@/properties/_core/paths";

type Params = { params: Promise<{ property: string; offer: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return properties.flatMap((p) => (p.content.offers?.offers ?? []).map((o) => ({ property: p.slug, offer: o.id })));
}

async function load({ params }: Params) {
  const { property: slug, offer } = await params;
  const property = await propertyFrom(Promise.resolve({ property: slug }), "offers");
  const o = property.content.offers!.offers.find((x) => x.id === offer);
  if (!o) notFound();
  return { property, offer: o };
}

export async function generateMetadata(args: Params): Promise<Metadata> {
  const { property, offer } = await load(args);
  const title = `${offer.name} | ${property.name}`;
  const description = `${offer.paragraphs[0]} ${offer.stay}. ${offer.price}.`.slice(0, 300);
  const url = `${propertyPath(property, "offers")}/${offer.id}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_IN", url, siteName: property.name, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Page(args: Params) {
  const { property, offer } = await load(args);
  return <OfferPage property={property} offer={offer} />;
}
