import { hotelImg as i } from "../images";
import type { RoomsContent } from "../../_core/types";

export const rooms: RoomsContent = {
  seo: {
    title: "Rooms & Suites | 5-Star Luxury Resort in Munnar | Blanket Hotel & Spa",
    description:
      "42 rooms and suites at Blanket Hotel & Spa, Munnar: Camellia, Premier, Valley Club, Honeymoon Pavilion and Presidential Suite, with valley, river and waterfall views and private balconies.",
  },
  banner: {
    eyebrow: "Rooms & suites",
    title: "Premium comfort in the hills of Munnar",
    image: { src: i.exterior36, alt: "The hotel on a tea-covered hillside above the valley" },
  },
  comforts: ["Air conditioning", "Free Wi-Fi", "Mini bar", "Hair dryer", "Iron box", "In-room safe", "LED TV", "Tea and coffee replenished daily", "Cubicle shower or bathtub"],
  rooms: [
    {
      id: "blanket-camellia",
      name: "Blanket Camellia",
      tagline: "A big glass window onto the valley",
      paragraphs: [
        "With a view that rivals the most romantic novels, the Camellia has a big glass window opening to the scenic valley. Take in the cool mountain breeze and sip a warm drink with your loved one beside you.",
        "The room comes with a 32-inch TV, mini bar, hair dryer, iron box, safe locker, air conditioning and Wi-Fi, and a cubicle washroom with all the basic toiletries.",
      ],
      facts: ["285 sq ft", "Valley view", "Cubicle washroom"],
      images: [
        { src: i.roomCamellia, alt: "A Camellia room with a large bed and a wall of windows onto the hills" },
        { src: i.roomCamellia39, alt: "The Camellia bed with a rose-petal runner and a window seat" },
        { src: i.roomCamellia12, alt: "A window seat in the Camellia looking out into the green valley" },
      ],
    },
    {
      id: "blanket-premier",
      name: "Blanket Premier",
      tagline: "A picture-postcard view from your balcony",
      paragraphs: [
        "A spacious room with 543 square feet of floor space, the Blanket Premier gives you a postcard view of the river, the tea plantations and the valley from its balcony.",
        "It has a 42-inch LED TV, mini bar, hair dryer, iron box, safe locker, air conditioning and Wi-Fi, a queen-sized bed and a cubicle shower bathroom. You may wish you could stay a little longer.",
      ],
      facts: ["543 sq ft", "Private balcony", "River and valley view", "Queen bed"],
      images: [
        { src: i.roomPremier, alt: "A Premier room with a bed, dining table and tall curtains" },
        { src: i.gardenPremierWashroom, alt: "A bright Premier bathroom with a glass shower" },
      ],
    },
    {
      id: "blanket-valley-club",
      name: "Blanket Valley Club",
      tagline: "Wake up to the sound of Attukad",
      paragraphs: [
        "The Valley Club has a view of eucalyptus trees and partial views of the waterfall. Imagine waking to the sound of Attukad while cradled in a warm, soft bed.",
        "The 543 sq ft room has a balcony facing the eucalyptus trees and tea plantation, a spacious bathroom with a shower and an individual jacuzzi, plus a mini bar, hair dryer, iron box, safe locker, air conditioning and Wi-Fi.",
      ],
      facts: ["543 sq ft", "Private balcony", "Jacuzzi", "Eucalyptus and partial waterfall view"],
      images: [
        { src: i.roomValleyClub, alt: "A Valley Club room with a padded headboard, dining table and a window onto the trees" },
        { src: i.roomValleyClub7, alt: "The Valley Club’s dining table and TV beside a bed with rose petals" },
        { src: i.roomValleyClubJacuzzi, alt: "The Valley Club bathroom with a jacuzzi tub and a glass shower" },
      ],
    },
    {
      id: "honeymoon-pavilion",
      name: "Honeymoon Pavilion",
      tagline: "Every honeymooner’s fantasy",
      paragraphs: [
        "A honeymooner’s dream come true. With 400 square feet of floor area, the Honeymoon Pavilion suits a honeymoon couple or anyone after a romantic getaway.",
        "Its exclusive private balcony gives a 180-degree panoramic view of the mountains, waterfall, river, tea plantations and valley. There is a 42-inch TV, mini bar, hair dryer, iron box, safe locker, air conditioning and Wi-Fi.",
      ],
      facts: ["400 sq ft", "Private balcony", "180° panoramic view"],
      images: [
        { src: i.roomHoneymoonPavilion, alt: "The Honeymoon Pavilion bedroom with rose petals and a balcony beyond the glass" },
        { src: i.roomHoneymoonPavilion2, alt: "The Honeymoon Pavilion looking out to the waterfall from the balcony doors" },
      ],
    },
    {
      id: "presidential-suite",
      name: "Presidential Suite",
      tagline: "Royal indulgence with a jacuzzi facing the valley",
      paragraphs: [
        "A room that fits its name. The Presidential Suite has a jacuzzi with a view of the valley, the Attukad falls, the river and the green tea plantations.",
        "With 680 square feet of combined space, it has a separate living room and bedroom, a coffee machine in the living room, a cubicle shower washroom, a 42-inch TV, mini bar, hair dryer, iron box, safe locker, air conditioning and Wi-Fi.",
      ],
      facts: ["680 sq ft", "Separate living room", "Jacuzzi facing the valley", "Coffee machine"],
      images: [
        { src: i.roomPresidential22, alt: "A guest in the jacuzzi beside a window looking onto the waterfall" },
        { src: i.roomPresidential23, alt: "A guest on the suite balcony above the waterfall" },
        { src: i.roomPresidentialJacuzzi, alt: "A couple on the balcony beside the jacuzzi, looking over the green valley" },
        { src: i.roomPresidentialLivingRoom, alt: "The Presidential Suite living area with a laid dining table and a balcony" },
        { src: i.roomPresidentialBedroom, alt: "The Presidential Suite bedroom with a padded headboard and rose petals" },
        { src: i.roomPresidential15, alt: "The suite’s glass-walled jacuzzi looking out to misty hills" },
      ],
    },
  ],
  faq: [
    { q: "What is the check-in and check-out time?", a: "Check-in is at 2:00 PM and check-out at 11:00 AM. Early check-in and late check-out depend on availability and may be chargeable." },
    { q: "Is breakfast included in the room rate?", a: "Yes, the room rate includes breakfast. Our buffet breakfast has South Indian, North Indian, Arabic and continental dishes. Buffet dinner is charged separately." },
    { q: "How do I confirm a reservation?", a: "A reservation is confirmed on an advance payment of 50%. The balance is settled on arrival, by cash or card. We accept all major credit cards except American Express." },
    { q: "How early should I book?", a: "As early as you can. We have only 42 rooms, so dates can sell out." },
    { q: "Can you arrange airport transfers and sightseeing?", a: "Yes. We can arrange airport transfers and day tours of Munnar at an additional charge." },
    { q: "How far are you from Munnar town?", a: "About 7 km." },
  ],
};
