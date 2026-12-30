import { daysImg as i } from "../images";
import type { OffersContent } from "../../_core/types";

// The two packages listed on blanketthekkady.com (Honeymoon and Family). The "Hills & Waterfalls" journey on that
// site is not listed here because it ran for June 2025 only. The source pages still show 2024-25 validity dates,
// so the terms ask guests to confirm today's dates instead of printing old ones.
const terms = [
  "The rates mentioned are applicable for 2 people for 2 nights and 3 days",
  "Not valid between 20th December 2026 and 10th January 2027. Please confirm the current validity dates with our reservations team",
  "Confirmation on a definite basis only on 100% advance payment",
  "Check-in time: 2:00 PM. Check-out time: 12:00 noon. Early check-in and late check-out are subject to availability and may be chargeable",
  "A valid government photo ID is mandatory for Indian guests; guests of other nationalities must present a valid passport and visa at check-in",
  "Guests are requested to carry nylon swimming costumes to use the swimming pool",
  "All government taxes are extra",
];

export const offers: OffersContent = {
  seo: {
    title: "Packages | Honeymoon & Family Packages in Thekkady | Blanket Days Resort & Spa",
    description: "Honeymoon and family packages at Blanket Days Resort & Spa, Thekkady: candlelight dinner, campfire, rope activities, nature walks and more.",
  },
  banner: {
    eyebrow: "Packages",
    title: "Honeymoon and family packages in Thekkady",
    image: { src: i.roomPavilionJacuzzi, alt: "The Blanket Pavilion with a jacuzzi and balcony in the forest" },
  },
  intro: "Two 2-night, 3-day packages for couples and families, with meals, evening programmes and the resort's rope, outdoor and indoor activities included. Rates shown are for two people.",
  offers: [
    {
      id: "honeymoon",
      name: "Honeymoon Package",
      stay: "Blanket Pavilion with jacuzzi | 2 nights & 3 days",
      price: "INR 39,995 + taxes",
      paragraphs: [
        "Celebrate the start of your journey together with a honeymoon package built around privacy and romance, in the tranquil forest setting of Thekkady.",
        "Spend two nights in the Blanket Pavilion room, with a king-sized bed, a jacuzzi and a private balcony looking out over the lush surroundings.",
      ],
      image: { src: i.roomPavilionJacuzzi, alt: "The Blanket Pavilion room with a jacuzzi and balcony" },
      inclusions: [
        "Two nights in the Blanket Pavilion room with jacuzzi and private balcony",
        "Daily breakfast",
        "Exclusive candlelight dinner",
        "Flower bed decoration",
        "Exclusive campfire setting",
        "Evening cultural programmes with traditional music and dance",
      ],
      experiences: [
        "Adventure rope activities: Burma bridge, cargo net and snake path",
        "Outdoor adventures: zip line, trampoline, archery and air gun shooting",
        "Indoor games: soccer board, billiards and foosball",
        "Cycling",
        "Guided nature walks through cardamom plantations",
        "Open gym and yoga sessions",
        "Sunset views",
      ],
      terms,
    },
    {
      id: "family",
      name: "Family Package",
      stay: "Blanket Elettaria Villa (Deluxe Room) | 2 nights & 3 days",
      price: "INR 34,950 + taxes",
      paragraphs: [
        "Escape to the serene landscapes of Thekkady with a family break that covers meals, a little pampering and plenty for children to do.",
        "Stay in the Blanket Elettaria Villa (Deluxe Room), and let two children up to 12 years old stay with you at no extra charge.",
      ],
      image: { src: i.roomElettariaBedroom, alt: "A Blanket Elettaria Villa bedroom" },
      inclusions: [
        "Two nights in the Blanket Elettaria Villa (Deluxe Room)",
        "Daily breakfast",
        "Special dinner",
        "20-minute relaxation massages",
        "A 500 g celebration cake",
        "Evening tea or coffee with cookies",
        "Complimentary stay for two children up to 12 years old",
        "Access to the kids' play area and kids' pool",
        "Elephant ride or interaction at a nearby elephant camp",
        "Interactive cooking demo of traditional Kerala dishes",
      ],
      experiences: [
        "Indoor game zone with board games, billiards and table tennis",
        "Bonfire and campfire evenings",
        "Cycling",
        "Open gym and yoga sessions",
        "Guided nature walks through cardamom plantations",
        "Adventure rope activities and outdoor adventures",
        "Sunset views",
      ],
      terms,
    },
  ],
};
