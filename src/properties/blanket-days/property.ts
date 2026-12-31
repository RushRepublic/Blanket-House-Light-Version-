import type { Property } from "../_core/types";
import { home } from "./content/home";
import { about } from "./content/about";
import { rooms } from "./content/rooms";
import { dining } from "./content/dining";
import { activities } from "./content/activities";
import { facilities } from "./content/facilities";
import { wellness } from "./content/wellness";
import { offers } from "./content/offers";
import { gallery } from "./content/gallery";
import { spices } from "./content/spices";
import { privacy } from "./content/privacy";
import { contact } from "./content/contact";

// Blanket Days Resort & Spa, Thekkady. Everything specific to this resort is in this folder:
// details here, page copy in ./content, photos in ./images.
export const blanketDays: Property = {
  slug: "blanket-days",
  stayId: "blanket-days-thekkady",
  name: "Blanket Days Resort & Spa",
  shortName: "Blanket Days",
  place: "Thekkady",
  tagline: "Private cottages and tree houses among the spice plantations of Thekkady.",
  bookingUrl:
    "https://blanketdaysresort.blanketthekkady.com/inst/#/home?propertyId=601MhquwYFZ17o9MfanNU1WwBVTIDnVh7wjY5OTk=&JDRN=Y&RoomID=177589,177614,177617,177618&gsId=601MhquwYFZ17o9MfanNU1WwBVTIDnVh7wjY5OTk=",
  contact: {
    phones: ["+91 8281508800", "+91 9778446700"],
    whatsapp: "+91 8281508800",
    email: "crs@blankethotelandresorts.com",
    address: ["Odamedu - Walardi Road", "Walardi P.O, Thekkady", "Kumily, Periyar, Kerala 685535"],
    postalCode: "685535",
    geo: { lat: 9.6237092, lng: 77.1199044 },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=9.6237092,77.1199044",
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/blanketdaysthekkady" },
    { label: "Facebook", href: "https://www.facebook.com/blanketdaysthekkady/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/blanket-resort-and-spa-thekkady/" },
  ],
  menu: [
    { label: "About", page: "about" },
    { label: "Rooms", page: "rooms" },
    { label: "Dining", page: "dining" },
    { label: "Activities", page: "activities" },
    { label: "Facilities", page: "facilities" },
    { label: "Wellness", page: "wellness" },
    { label: "Spices & Thekkady", page: "spices" },
    { label: "Packages", page: "offers" },
    { label: "Gallery", page: "gallery" },
    { label: "Contact", page: "contact" },
  ],
  footerRooms: [
    { label: "Blanket Elettaria", href: "/blanket-days/rooms#elettaria" },
    { label: "Blanket Pavilion", href: "/blanket-days/rooms#pavilion" },
    { label: "Blanket Nest", href: "/blanket-days/rooms#nest" },
    { label: "Honeymoon Villa", href: "/blanket-days/rooms#honeymoon-villa" },
  ],
  content: { home, about, rooms, dining, activities, facilities, wellness, spices, offers, gallery, privacy, contact },
};
