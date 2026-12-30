import { hotelImg as i } from "../images";
import type { WellnessContent } from "../../_core/types";

export const wellness: WellnessContent = {
  seo: {
    title: "Ayurveda Spa in Munnar | Thulasi Ayurveda | Blanket Hotel & Spa",
    description: "Thulasi Ayurveda at Blanket Hotel & Spa, Munnar: rejuvenation therapy, herbal face and hair care, Abhyangam, Shirodhara and rejuvenation programmes, with yoga and meditation.",
  },
  banner: {
    eyebrow: "Ayurveda & wellness",
    title: "Thulasi Ayurveda: harmony of mind and body",
    image: { src: i.ayurveda41, alt: "A treatment table in the Thulasi Ayurveda Spa beside a large window" },
  },
  intro: {
    title: "The science of life",
    paragraphs: [
      "Ayurveda, the science of life and longevity, is among the oldest health-care systems in the world. It aims to prevent disease as well as cure it, restoring harmony between people and nature. In Kerala it is a way of life.",
      "At Thulasi, our in-house sanctuary, experienced therapists offer traditional Kerala therapies and herbal treatments, with an Ayurveda doctor for consultations. Yoga and meditation are taught in the morning by our in-house instructor.",
    ],
    image: { src: i.ayurveda40, alt: "The reception of Thulasi Ayurveda with a desk and a seating area" },
  },
  blocks: [
    {
      title: "Soukhya",
      body: "Rejuvenation Therapy (INR 4,000): a rhythmic warm herbal oil massage from head to toe, chosen for your dosha. Herbal Face Care (INR 3,000): a medicated-herb facial with kumkumadi oil. Head and Hair Care (INR 3,000): an Ayurvedic hot-oil scalp massage with a hot towel compress and hair pack.",
      image: { src: i.ayurveda41, alt: "A treatment table set with a brass lamp and rose petals" },
    },
    {
      title: "Express services (half an hour)",
      body: "Foot Care (INR 2,000) to ease tired legs, Back and Spine Care (INR 2,500) for the neck and back, and Mind Care (INR 2,500), a traditional Indian head massage with medicated oil for stress and tension.",
      image: { src: i.roomValleyClubJacuzzi, alt: "A jacuzzi bath and glass shower in a Valley Club bathroom" },
    },
    {
      title: "Abhyangam and Shirodhara",
      body: "Traditional Kerala oil massage with Shirodhara (90 minutes), head and face massage (40 minutes), Nasya (30 minutes), Shirodhara (45 minutes), Kizhi (45 minutes), Udwarthanam with herbal steam bath (60 minutes) and Pichu (30 minutes). Ask our Ayurveda doctor which suits you.",
      image: { src: i.roomPresidential22, alt: "A guest relaxing in a bath beside a window onto the waterfall" },
    },
    {
      title: "Rejuvenation programmes",
      body: "A 3-day programme (oil massage, Shirodhara, then oil massage with Podikizhi) or a 5-day programme (three days of oil massage, Shirodhara with head massage, then oil massage with Podikizhi).",
      image: { src: i.ayurveda40, alt: "The Thulasi Ayurveda reception" },
    },
  ],
  therapies: {
    title: "Treatments and therapies",
    names: ["Rejuvenation therapy", "Herbal face care", "Head and hair care", "Abhyangam (Kerala oil massage)", "Shirodhara", "Nasya", "Kizhi", "Udwarthanam with herbal steam bath", "Pichu", "Yoga and meditation"],
  },
};
