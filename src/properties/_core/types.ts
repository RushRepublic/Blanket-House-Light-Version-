import type { StaticImageData } from "next/image";

// ─────────────────────────────────────────────────────────────────────────────
// What a "property" (a Blanket resort) is.
//
// A resort is DATA: one `Property` object (src/properties/<slug>/property.ts) plus its content files.
// All pages, the menu bar and the footer are shared code that reads this shape, so every resort
// is laid out the same way and a new resort never needs new page code.
// ─────────────────────────────────────────────────────────────────────────────

export type Img = { src: StaticImageData; alt: string; focus?: string };

export type Seo = { title: string; description: string };

/** Top-of-page photo banner shared by every inner page. */
/** `video` is a Vimeo video id. On a resort's front page it replaces the whole banner: the film plays alone, with no text or buttons over it. The photo is the poster shown while it loads. */
export type Banner = { eyebrow?: string; title: string; lede?: string; image: Img; video?: string };

export type Cta = { label: string; href: string };

// ── Page content ────────────────────────────────────────────────────────────

export type Feature = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  image: Img;
  link?: Cta;
  chips?: string[];
};

export type HomeContent = {
  seo: Seo;
  hero: Banner;
  welcome: { eyebrow: string; title: string; subtitle?: string; paragraphs: string[]; link?: Cta; images: Img[] };
  rooms: { eyebrow: string; title: string; lede: string };
  features: Feature[];
  cta: { title: string; body: string };
};

export type Room = {
  id: string;
  name: string;
  tagline: string;
  paragraphs: string[];
  facts?: string[];
  images: Img[]; // first = main photo, the rest = thumbnails
  /** A longer write-up shown on the room's own page (/rooms/<id>). */
  detail?: RoomDetail;
};
export type RoomDetail = { title: string | null; blocks: SightBlock[] };
export type Faq = { q: string; a: string };
/** `comforts` is the shared in-room amenity list; `faq` is shown under the rooms. */
export type RoomsContent = { seo: Seo; banner: Banner; rooms: Room[]; comforts?: string[]; faq?: Faq[] };

export type Venue = { id: string; eyebrow: string; title: string; paragraphs: string[]; image: Img };
export type DiningContent = { seo: Seo; banner: Banner; intro: string; venues: Venue[]; gallery: Img[] };

export type NamedPhoto = { name: string; image: Img; note?: string };
/** `blurb` is the line shown when the card opens on the Activities row. */
export type ActivityGroup = { title: string; blurb?: string; items: NamedPhoto[]; also?: string[] };
export type ActivitiesContent = { seo: Seo; banner: Banner; intro: string; groups: ActivityGroup[] };

/** Optional write-ups shown under the facilities photos (capacities, timings, how a space is used). */
export type FacilityDetail = { title: string; paragraphs: string[]; facts?: string[] };
export type FacilitiesContent = { seo: Seo; banner: Banner; plainHeading?: boolean; intro: string; items: NamedPhoto[]; details?: FacilityDetail[] };

export type WellnessContent = {
  seo: Seo;
  banner: Banner;
  /** Show a plain heading instead of the full-width photo banner. */
  plainHeading?: boolean;
  intro: { title: string; paragraphs: string[]; image: Img };
  blocks: { title: string; body: string; image: Img }[];
  therapies: { title: string; names: string[] };
};

export type AboutContent = {
  seo: Seo;
  banner: Banner;
  paragraphs: string[];
  sections: { title: string; body: string; image: Img }[];
  why: { title: string; body: string }[];
};

export type Offer = {
  id: string;
  name: string;
  stay: string; // e.g. "Riverside Grove Villa | 2 Nights & 3 Days"
  price: string; // e.g. "INR 53,560 + taxes"
  paragraphs: string[];
  image: Img;
  inclusions: string[];
  experiences: string[];
  terms: string[];
};
export type OffersContent = { seo: Seo; banner: Banner; intro: string; offers: Offer[] };

/** One block of a sight's own page: a heading, a paragraph, a question (the answer follows as a paragraph) or a bullet list. */
export type SightBlock = { t: "h2" | "h3" | "p" | "q"; text: string } | { t: "ul"; items: string[] } | { t: "img"; image: Img };
export type SightPage = { image: Img; title: string | null; description: string; blocks: SightBlock[] };

/** A place to visit. With a `slug` and `page` it also gets its own page at /<resort>/explore/<slug>. */
export type Attraction = { name: string; distance: string; body: string; timings?: string; highlights?: string; slug?: string; image?: Img; page?: SightPage };
export type ExploreContent = { seo: Seo; banner: Banner; intro: string; attractions: Attraction[] };

export type GalleryContent = { seo: Seo; banner: Banner; categories: string[]; items: { image: Img; category: string }[] };

export type ContactContent = { seo: Seo; banner: Banner; intro: string; faq?: Faq[] };

/** A plain text page (yoga, privacy policy): an optional photo, then headings, paragraphs and lists. */
export type DocContent = { seo: Seo; banner: Banner; intro?: string; image?: Img; blocks: SightBlock[] };

/** A themed page for one kind of guest (families, honeymooners): sections of photo cards, plus a closing call to action. */
export type ThemeSection = { title: string; blurb?: string; items: { name: string; note?: string; image: Img }[]; list?: string[]; link?: { label: string; page: PageKey } };
export type ThemeContent = { seo: Seo; banner: Banner; intro: string; sections: ThemeSection[]; closing: { title: string; body: string } };

/** Long reads: an index of stories, each with its own page. */
export type Story = { slug: string; title: string; excerpt: string; description: string; image: Img; blocks: SightBlock[] };
export type StoriesContent = { seo: Seo; banner: Banner; intro: string; stories: Story[] };

/** Frequently asked questions in titled groups. */
export type FaqContent = { seo: Seo; banner: Banner; intro: string; groups: { title: string; items: Faq[] }[] };

/** Guest video reviews: YouTube video ids and their titles. */
export type ReviewsContent = { seo: Seo; banner: Banner; intro: string; videos: { id: string; title: string }[]; links?: { label: string; href: string }[] };

export type PropertyContent = {
  home: HomeContent;
  about?: AboutContent;
  rooms?: RoomsContent;
  dining?: DiningContent;
  activities?: ActivitiesContent;
  facilities?: FacilitiesContent;
  wellness?: WellnessContent;
  offers?: OffersContent;
  explore?: ExploreContent;
  gallery?: GalleryContent;
  family?: ThemeContent;
  honeymoon?: ThemeContent;
  stories?: StoriesContent;
  faq?: FaqContent;
  yoga?: DocContent;
  spices?: DocContent;
  reviews?: ReviewsContent;
  privacy?: DocContent;
  contact: ContactContent;
};

/** The pages a resort can have. Each one is a route under /<slug>/ and a key of PropertyContent. */
export type PageKey = Exclude<keyof PropertyContent, "home">;

// ── The property itself ─────────────────────────────────────────────────────

export type Property = {
  /** URL segment: /<slug>, /<slug>/rooms, … */
  slug: string;
  /** Matches a `stay` value in the booking backend, so enquiries are tagged with this resort. */
  stayId: string;
  name: string;
  shortName: string;
  place: string;
  tagline: string;
  /** Booking engine page (opens in a new tab). Leave out to send guests to the contact page. */
  bookingUrl?: string;
  contact: {
    phones: string[];
    whatsapp: string;
    email: string;
    address: string[];
    mapUrl?: string;
    geo?: { lat: number; lng: number };
    postalCode?: string;
  };
  social: { label: "Instagram" | "Facebook" | "YouTube" | "LinkedIn" | "X"; href: string }[];
  /** The menu bar and footer links, in order. `page` must be one of the pages this property has content for. */
  menu: { label: string; page: PageKey | "home" }[];
  /** Short list shown in the footer under "Stay". */
  footerRooms?: { label: string; href: string }[];
  /** Shown on the property schema. */
  checkIn?: string;
  checkOut?: string;
  content: PropertyContent;
};
