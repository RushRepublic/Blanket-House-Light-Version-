import type { Property } from "../_core/types";
import { home } from "./content/home";
import { about } from "./content/about";
import { rooms } from "./content/rooms";
import { dining } from "./content/dining";
import { activities } from "./content/activities";
import { facilities } from "./content/facilities";
import { wellness } from "./content/wellness";
import { offers } from "./content/offers";
import { explore } from "./content/explore";
import { gallery } from "./content/gallery";
import { contact } from "./content/contact";
import { yoga } from "./content/yoga";
import { reviews } from "./content/reviews";
import { privacy } from "./content/privacy";

// Blanket Hotel & Spa, Munnar (Pallivasal, beside the Attukad Waterfalls). Everything specific to this resort is in
// this folder: details here, page copy in ./content, photos in ./images.
export const blanketHotel: Property = {
  slug: "blanket-hotel",
  stayId: "blanket-hotel-munnar",
  name: "Blanket Hotel & Spa",
  shortName: "Blanket Hotel & Spa",
  place: "Munnar",
  tagline: "A luxury hotel and Ayurveda spa above the Attukad Waterfalls in Munnar, with valley views, an infinity pool and tea gardens all around.",
  bookingUrl: "https://blankethotel.blanketmunnar.com/inst/#home?propertyId=603MjYnEhKZZGMY24thLsw6MFSKVNk3Jt32G2Mzc=&JDRN=Y",
  contact: {
    phones: ["+91 4868 254 600", "+91 8281806633", "+91 8281806611"],
    whatsapp: "+91 8281806633",
    email: "info@blanketmunnar.com",
    address: ["Attukad Waterfalls, Aluva - Munnar Road", "Pallivasal, Munnar, Kerala 685565"],
    postalCode: "685565",
    geo: { lat: 10.051632, lng: 77.0575761 },
    mapUrl: "https://www.google.com/maps?cid=1021711649987458454",
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/blanketmunnar" },
    { label: "Facebook", href: "https://www.facebook.com/blankethotelandspa" },
    { label: "YouTube", href: "https://youtube.com/@BlanketHotelandSpa" },
    { label: "X", href: "https://x.com/blanketmunnar" },
  ],
  menu: [
    { label: "About", page: "about" },
    { label: "Rooms & Suites", page: "rooms" },
    { label: "Dining", page: "dining" },
    { label: "Experiences", page: "activities" },
    { label: "Facilities", page: "facilities" },
    { label: "Ayurveda", page: "wellness" },
    { label: "Yoga & Meditation", page: "yoga" },
    { label: "Packages", page: "offers" },
    { label: "Explore Munnar", page: "explore" },
    { label: "Gallery", page: "gallery" },
    { label: "Guest Reviews", page: "reviews" },
    { label: "Contact", page: "contact" },
  ],
  footerRooms: [
    { label: "Blanket Camellia", href: "/blanket-hotel/rooms#blanket-camellia" },
    { label: "Blanket Premier", href: "/blanket-hotel/rooms#blanket-premier" },
    { label: "Blanket Valley Club", href: "/blanket-hotel/rooms#blanket-valley-club" },
    { label: "Honeymoon Pavilion", href: "/blanket-hotel/rooms#honeymoon-pavilion" },
    { label: "Presidential Suite", href: "/blanket-hotel/rooms#presidential-suite" },
  ],
  checkIn: "14:00",
  checkOut: "11:00",
  content: { home, about, rooms, dining, activities, facilities, wellness, yoga, offers, explore, gallery, reviews, privacy, contact },
};
