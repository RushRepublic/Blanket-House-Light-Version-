// Location-specific guest reviews, one set per resort.
//
// PLACEHOLDER DATA. Everything in [square brackets] is a stand-in until the TripAdvisor Content API
// (or the official widget) is connected. The three genuine guest quotes that were already on the
// site are kept under the resort they were written about. Replace `rating`, `count`, `listingUrl`
// and `reviews` with the live data; the layout needs no other change.

export type ResortReview = {
  lead: string;
  body: string[];
  rating: number;
  by: string;
  meta?: string;
};

export type ResortReviews = {
  slug: string;
  short: string;
  location: string;
  rating: string;
  count: string;
  listingUrl: string;
  reviews: ResortReview[];
};

const placeholder = (n: number): ResortReview => ({
  lead: "[Review headline from TripAdvisor]",
  body: ["[Review text will appear here once the TripAdvisor connection is live.]"],
  rating: 5,
  by: "[Reviewer name]",
  meta: `[Month Year] · via TripAdvisor`,
});

export const resortReviews: ResortReviews[] = [
  {
    slug: "blanket-days-thekkady",
    short: "Blanket Days",
    location: "Thekkady",
    rating: "[4.5]",
    count: "[000]",
    listingUrl: "[TripAdvisor link: Blanket Days]",
    reviews: [
      {
        lead: "The best balance of forest adventure and calm.",
        body: [
          "We stayed at Blanket Days expecting a slow-paced family trip and were pleasantly surprised by how much there was to do right on the grounds. Combined with great food and genuinely kind staff, it's a stay we'd happily recommend to family and friends.",
        ],
        rating: 5,
        by: "Rithisha",
      },
      {
        lead: "A completely authentic side of southern India.",
        body: [
          "We wanted to experience Kerala's forests without sacrificing comfort, and Blanket Days delivered beyond expectations. Our Ayurveda treatment was easily one of the most relaxing afternoons we've had on holiday. Thoughtful activities, wonderful meals, and views you simply never get tired of looking at.",
        ],
        rating: 5,
        by: "Melina Rosario",
      },
      placeholder(3),
      placeholder(4),
    ],
  },
  {
    slug: "blanket-riverside-munnar",
    short: "Blanket Riverside",
    location: "Munnar",
    rating: "[4.5]",
    count: "[000]",
    listingUrl: "[TripAdvisor link: Blanket Riverside]",
    reviews: [placeholder(1), placeholder(2), placeholder(3), placeholder(4)],
  },
  {
    slug: "blanket-hotel-munnar",
    short: "Blanket Munnar",
    location: "Munnar",
    rating: "[4.5]",
    count: "[000]",
    listingUrl: "[TripAdvisor link: Blanket Hotel & Spa]",
    reviews: [
      {
        lead: "Everything you hope for in a Munnar stay.",
        body: [
          "Away from the busy town roads, this hotel feels serene and welcoming from the start. The rooms are cosy and well-designed, and the food is delicious. Blanket Hotel & Spa was definitely a place to genuinely rest, take in the scenery, and let the outside world fade away.",
        ],
        rating: 5,
        by: "Ashraf Mohammed",
      },
      placeholder(2),
      placeholder(3),
      placeholder(4),
    ],
  },
];
