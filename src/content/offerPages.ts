import type { StaticImageData } from "next/image";
import { img } from "./images";
import type { PackageTag } from "./journeyPackages";

// Keywords and slugs come from the client's SEO sheet (rows "offers" and its three sub pages).
// The packages themselves are the resorts' real ones, see propertyOffers.ts.
export const offersIndex = {
  path: "/offers",
  keyword: "Kerala resorts packages",
  metaTitle: "Kerala resorts packages and offers",
  metaDescription:
    "Browse Kerala resorts packages from Blanket Hotels & Resorts: honeymoon and family packages at Blanket Days in Thekkady, and at Blanket Riverside and Blanket Hotel & Spa in Munnar.",
  h1: "Kerala resorts packages",
  cover: { image: img.stayRiversideExterior132, alt: "Blanket Riverside on a green hillside above the river in Munnar" },
  intro:
    "The current packages of our three resorts, with the room, meals and experiences included. Choose one to see everything it offers, then enquire with the resort that hosts it.",
};

export type OfferPage = {
  slug: string;
  path: string;
  label: string; // short name used in menus and cards
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  cardText: string; // shown on the /offers page
  cover: { image: StaticImageData; alt: string }; // card photo on /offers
  tag: PackageTag; // which packages this filter shows (the /offers index shows them all)
};

export const offerPages: OfferPage[] = [
  {
    slug: "kerala-packages",
    path: "/kerala-packages",
    label: "Kerala packages",
    keyword: "Kerala packages",
    metaTitle: "Kerala packages: Munnar and Thekkady resort stays",
    metaDescription:
      "Kerala packages at Blanket's three resorts: honeymoon and family stays in the tea hills of Munnar and the forests of Thekkady, with meals and experiences included.",
    h1: "Kerala packages",
    intro:
      "Every Blanket package at a glance. Stay in the tea hills of Munnar or the forests of Thekkady, with meals, experiences and the rest of the details listed for each.",
    cardText: "Every current package across Munnar and Thekkady.",
    cover: { image: img.stayMunnarEveningView, alt: "Evening view of Blanket Hotel & Spa among the tea hills and waterfall in Munnar" },
    tag: "journey",
  },
  {
    slug: "kerala-tour-packages-family",
    path: "/kerala-tour-packages-family",
    label: "Family tour packages",
    keyword: "Kerala tour packages for family",
    metaTitle: "Kerala tour packages for family",
    metaDescription:
      "Kerala tour packages for family: resort stays in Thekkady and Munnar with meals, activities and room for children.",
    h1: "Kerala tour packages for family",
    intro:
      "Space for children to run and activities for every age. These family packages are hosted at our resorts in the forest of Thekkady and the hills of Munnar.",
    cardText: "Meals, activities and space for children to explore.",
    cover: { image: img.stayDaysNest, alt: "Thatched Blanket Nest tree house rising above the forest canopy" },
    tag: "family",
  },
  {
    slug: "kerala-honeymoon-packages",
    path: "/kerala-honeymoon-packages",
    label: "Honeymoon packages",
    keyword: "Kerala honeymoon packages",
    metaTitle: "Kerala honeymoon packages",
    metaDescription:
      "Kerala honeymoon packages at Thekkady and Munnar: jacuzzi pavilions, private-pool villas, candlelight dinners and couples' Ayurveda.",
    h1: "Kerala honeymoon packages",
    intro:
      "Private jacuzzis and pools, candlelit dinners and quiet mornings. These honeymoon packages are hosted at our resorts in the forest of Thekkady and the hills of Munnar.",
    cardText: "Jacuzzi and private-pool stays, candlelight dinners and couples' spa therapy.",
    cover: { image: img.daysHoneymoonPool, alt: "Guest relaxing in the private pool of the Honeymoon Villa" },
    tag: "honeymoon",
  },
];
