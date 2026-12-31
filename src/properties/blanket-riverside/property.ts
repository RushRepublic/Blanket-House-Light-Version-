import type { Property } from "../_core/types";
import { home } from "./content/home";
import { about } from "./content/about";
import { rooms } from "./content/rooms";
import { dining } from "./content/dining";
import { activities } from "./content/activities";
import { facilities } from "./content/facilities";
import { offers } from "./content/offers";
import { explore } from "./content/explore";
import { gallery } from "./content/gallery";
import { contact } from "./content/contact";
import { family } from "./content/family";
import { honeymoon } from "./content/honeymoon";
import { stories } from "./content/stories";
import { faq } from "./content/faq";

// Blanket Riverside Resort & Spa, Munnar. Everything specific to this resort is in this folder:
// details here, page copy in ./content, photos in ./images.
export const blanketRiverside: Property = {
  slug: "blanket-riverside",
  stayId: "blanket-riverside-munnar",
  name: "Blanket Riverside Resort & Spa",
  shortName: "Blanket Riverside",
  place: "Munnar",
  tagline: "A luxury riverside resort on the banks of the Muthirapuzha River in Munnar, with private pool villas and an Ayurveda spa.",
  bookingUrl: "https://book.blanketriverside.com/inst/#home?propertyId=642NT1TPbWoB8bXLzjQNcnLZI3UJtAbkMdtN4gxMzI=&JDRN=Y",
  contact: {
    phones: ["+91 8281806611", "+91 484 351 7070"],
    whatsapp: "+91 8281806611",
    email: "info@blanketriverside.com",
    address: ["Near Power House, Muthirapuzhayar Bridge", "Muthirapuzhayar Road", "Chithirapuram, Munnar, Kerala 685565"],
    postalCode: "685565",
    geo: { lat: 10.029233, lng: 77.05581 },
    mapUrl: "https://maps.app.goo.gl/pmg6WWeTWCRTYpy8A",
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/blanketriversidemunnar" },
    { label: "Facebook", href: "https://www.facebook.com/Blanket.Riverside" },
    { label: "YouTube", href: "https://www.youtube.com/@blanketriversideresortmunnar" },
    { label: "X", href: "https://x.com/blanketriversid" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/blanket-riverside-resort-and-spa/" },
  ],
  menu: [
    { label: "About", page: "about" },
    { label: "Accommodation", page: "rooms" },
    { label: "Dining", page: "dining" },
    { label: "Experiences", page: "activities" },
    { label: "Facilities", page: "facilities" },
    { label: "Offers", page: "offers" },
    { label: "Explore Munnar", page: "explore" },
    { label: "Honeymoon", page: "honeymoon" },
    { label: "Family", page: "family" },
    { label: "Gallery", page: "gallery" },
    { label: "Stories", page: "stories" },
    { label: "FAQs", page: "faq" },
    { label: "Contact", page: "contact" },
  ],
  footerRooms: [
    { label: "Rivelle Retreat", href: "/blanket-riverside/rooms#rivelle-retreat" },
    { label: "Riverside Grove Villa", href: "/blanket-riverside/rooms#riverside-grove-villa" },
    { label: "Garden Cascade Villa", href: "/blanket-riverside/rooms#garden-cascade-villa" },
    { label: "Riverside Pool Villa", href: "/blanket-riverside/rooms#riverside-pool-villa" },
  ],
  checkIn: "14:00",
  checkOut: "11:00",
  content: { home, about, rooms, dining, activities, facilities, offers, explore, gallery, family, honeymoon, stories, faq, contact },
};
