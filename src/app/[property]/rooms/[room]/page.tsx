import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RoomPage from "@/properties/_core/pages/RoomPage";
import { properties } from "@/properties/_core/registry";
import { propertyFrom } from "@/properties/_core/route";
import { propertyPath } from "@/properties/_core/paths";

type Params = { params: Promise<{ property: string; room: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return properties.flatMap((p) => (p.content.rooms?.rooms ?? []).filter((r) => r.detail).map((r) => ({ property: p.slug, room: r.id })));
}

async function load({ params }: Params) {
  const { property: slug, room } = await params;
  const property = await propertyFrom(Promise.resolve({ property: slug }), "rooms");
  const r = property.content.rooms!.rooms.find((x) => x.id === room && x.detail);
  if (!r) notFound();
  return { property, room: r };
}

export async function generateMetadata(args: Params): Promise<Metadata> {
  const { property, room } = await load(args);
  const title = `${room.detail!.title ?? room.name} | ${property.name}`;
  const description = room.paragraphs[0].slice(0, 300);
  const url = `${propertyPath(property, "rooms")}/${room.id}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_IN", url, siteName: property.name, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Page(args: Params) {
  const { property, room } = await load(args);
  return <RoomPage property={property} room={room} />;
}
