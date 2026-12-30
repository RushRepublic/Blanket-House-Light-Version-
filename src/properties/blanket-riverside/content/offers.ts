import { riversideImg as i } from "../images";
import type { OffersContent } from "../../_core/types";

const terms = (nights: string) => [
  `Package is applicable for 2 adults for ${nights}`,
  "Valid from 1st June 2026 to 31st May 2027 (not valid between 20th December 2026 and 10th January 2027)",
  "Reservation will be confirmed upon receipt of 50% advance payment",
  "Check-in time: 2:00 PM. Check-out time: 11:00 AM",
  "Early check-in and late check-out are subject to availability and may incur additional charges",
  "A valid government-issued photo ID is mandatory at check-in",
  "International guests must present a valid passport and visa",
  "Guests are requested to carry appropriate nylon swimwear for pool access",
  "Government taxes are applicable extra",
];

export const offers: OffersContent = {
  seo: {
    title: "Offers | Blanket Riverside Resort & Spa, Munnar",
    description: "Exclusive couples offers at Blanket Riverside Resort, Munnar: luxury villas, romantic dining, spa therapy and curated Munnar sightseeing.",
  },
  banner: {
    eyebrow: "Offers",
    title: "Romantic escapes by the river",
    image: { src: i.candleRiver, alt: "A couple at a candle-lit table on a deck above the river" },
  },
  intro: "Two couples’ packages for honeymoons, anniversaries and romantic escapes, each with a candle-light dinner, spa therapy and Munnar sightseeing included.",
  offers: [
    {
      id: "romantic-rendezvous",
      name: "Romantic Rendezvous Package",
      stay: "Riverside Grove Villa | 2 nights & 3 days",
      price: "INR 53,560 + taxes",
      paragraphs: [
        "Celebrate love amidst the enchanting beauty of Munnar with our specially curated Romantic Rendezvous Package. Whether it is your honeymoon, anniversary or a romantic escape, this experience is designed to create unforgettable memories with signature Blanket hospitality.",
        "Stay in the elegant Riverside Grove Villa, surrounded by lush greenery, tranquil river views and the soothing sounds of nature, for the perfect blend of privacy, romance and luxury.",
      ],
      image: { src: i.roomGroveBedroom2, alt: "A Riverside Grove Villa bedroom with a large window onto the river" },
      inclusions: [
        "Accommodation in Riverside Grove Villa",
        "Daily breakfast and dinner for the couple",
        "One exclusive romantic candle-light dinner",
        "Traditional Kerala bride & groom experience",
        "Honeymoon cake, fresh fruit basket and flower bed decoration once during the stay",
        "1 hour Ayurveda rejuvenation therapy at Tulasi Spa",
        "Complimentary Cochin airport / railway station pickup and drop by sedan cab",
        "One full-day Munnar sightseeing tour covering major attractions",
        "Complimentary access to the infinity pool, indoor and outdoor recreational activities and adventure activities",
      ],
      experiences: ["Bamboo rafting experience", "Tea tasting session", "Plantation & nature walks", "Horse riding", "Evening campfire ambience", "Scenic riverside dining experiences"],
      terms: terms("2 nights & 3 days"),
    },
    {
      id: "riverside-royale-escape",
      name: "The Riverside Royale Escape",
      stay: "Riverside Pool Villa | 3 nights & 4 days",
      price: "INR 99,999 + taxes",
      paragraphs: [
        "Escape into a world of romance, luxury and nature with our exclusive Riverside Royale Escape package. Thoughtfully curated for honeymooners, anniversaries and couples seeking a memorable getaway, it promises privacy, comfort and unforgettable moments amidst the serene beauty of Munnar.",
        "Stay in our luxurious Riverside Pool Villa, with elegant interiors, a private pool, breathtaking river views and tranquil natural surroundings, the perfect setting for a romantic retreat.",
      ],
      image: { src: i.roomPoolSunset, alt: "The private pool of a Riverside Pool Villa at sunset, with the hills behind", focus: "50% 60%" },
      inclusions: [
        "Accommodation in Riverside Pool Villa",
        "Daily breakfast and dinner for the couple",
        "Exclusive romantic candle-light dinner(s) during the stay",
        "One private bonfire experience",
        "Traditional Kerala bride & groom experience",
        "Honeymoon cake, fresh fruit basket and flower bed decoration once during the stay",
        "1 hour Ayurveda rejuvenation therapy at Tulasi Spa",
        "Complimentary Cochin airport / railway station pickup and drop by Innova Crysta",
        "Two full-day Munnar sightseeing tours covering major attractions",
        "Complimentary access to the infinity pool, indoor and outdoor recreational activities and adventure activities",
      ],
      experiences: ["Bamboo rafting experience", "Tea tasting session", "Plantation & nature walks", "Horse riding", "Evening campfire ambience", "Riverside hi-tea experiences"],
      terms: terms("3 nights & 4 days"),
    },
  ],
};
