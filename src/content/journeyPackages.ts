// Which filter a package belongs to on the Offers pages. The packages themselves are the resorts' real ones (see propertyOffers.ts).
export type PackageTag = "journey" | "family" | "honeymoon";

export const journeyPage = {
  // Keyword and URL come from the client's SEO sheet (Journeys row: "Best time to visit kerala").
  // The page file is src/app/journeys; next.config.ts serves it at this URL (the sheet's slug, spelled as given).
  path: "/best-time-to-visit-kerala",
  keyword: "Best time to visit Kerala",
  metaTitle: "Best time to visit Kerala: Munnar and Thekkady stays",
  metaDescription:
    "Plan the best time to visit Kerala. Munnar and Thekkady are lovely in every season; see the current honeymoon and family packages at Blanket Hotels & Resorts.",
  h1: "Best time to visit Kerala",
  intro:
    "Kerala's hills and forests change with every season, and Munnar and Thekkady each have their own best months. Whenever you choose to come, these are our current packages, with the room, meals and experiences included.",
  packagesHeading: "Current packages in Munnar and Thekkady",
};
