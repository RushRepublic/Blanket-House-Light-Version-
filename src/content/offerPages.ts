import type { StaticImageData } from "next/image";
import { img } from "./images";
import type { PackageTag } from "./journeyPackages";

// Keywords and slugs come from the client's SEO sheet (rows "offers" and its three sub pages).
// Package prices and wording are placeholders, see journeyPackages.ts.
export const offersIndex = {
  path: "/offers",
  keyword: "Kerala resorts packages",
  metaTitle: "Kerala resorts packages and offers",
  metaDescription:
    "Browse Kerala resorts packages from Blanket Hotels & Resorts: multi-night stays across Munnar and Thekkady, family tour packages and honeymoon packages.",
  h1: "Kerala resorts packages",
  cover: { image: img.stayRiversideExterior132, alt: "Blanket Riverside on a green hillside above the river in Munnar" },
  intro:
    "Choose a package that suits how you travel. Every one pairs our resorts in Munnar and Thekkady, with the drive between them planned for you.",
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
      "Kerala packages that combine the tea hills of Munnar with the forests of Thekkady. Compare stays from 2 to 6 nights across Blanket's three resorts.",
    h1: "Kerala packages",
    intro:
      "Every Blanket package at a glance. Stay in the tea hills of Munnar, the forests of Thekkady, or both, with transfers between our resorts included.",
    cardText: "Every stay combination across Munnar and Thekkady, from 2 to 6 nights.",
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
      "Kerala tour packages for family: resort stays in Munnar and Thekkady with rope courses, archery, rafting, nature walks and room for children.",
    h1: "Kerala tour packages for family",
    intro:
      "Space for children to run, activities for every age and a drive that is easy to break up. These family stays pair our resorts in the hills and the forest.",
    cardText: "Rope courses, rafting and nature walks, with space for children to explore.",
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
      "Kerala honeymoon packages across Munnar and Thekkady: honeymoon pavilions, private-pool villas, candlelight dinners and couples' Ayurveda.",
    h1: "Kerala honeymoon packages",
    intro:
      "Private pools, candlelit dinners and quiet mornings above the clouds. These honeymoon stays move from the misty hills of Munnar to the forest of Thekkady.",
    cardText: "Private-pool villas, candlelight dinners and couples' Ayurveda.",
    cover: { image: img.daysHoneymoonPool, alt: "Guest relaxing in the private pool of the Honeymoon Villa" },
    tag: "honeymoon",
  },
];
