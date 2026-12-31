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

// The guide to choosing a month, shown on the "Best time to visit Kerala" page above the packages.
export const journeyGuide = {
  heading: "When is the best time to visit Kerala?",
  lede: "For most travellers the best time to visit Kerala is between October and March, when the weather is cool, dry and clear. But the hills are worth visiting in every season. Munnar and Thekkady are both high-altitude, so they stay cooler than the coast, and each month shows a different side of the landscape.",
  seasons: [
    {
      name: "Winter, December to February",
      tag: "Best for sightseeing",
      text: "Clear skies, crisp mornings and comfortable days make this the busiest and most popular time. In Munnar, early mornings can be chilly, with mist over the tea estates. In Thekkady the forest trails are dry, boat cruises on Periyar Lake are at their best and the spice gardens are in harvest. Book early for Christmas and New Year.",
    },
    {
      name: "Summer, March to May",
      tag: "Best for families and a cool escape",
      text: "The plains are hot, but the hills stay pleasantly cool, which is why families come to Munnar in April and May. Flower shows and blossoming trees brighten the hills. In Thekkady, plan outdoor time for early mornings and evenings, when wildlife comes closer to the water, and keep the afternoons for the pool or an Ayurvedic treatment.",
    },
    {
      name: "Monsoon, June to September",
      tag: "Best for quiet, green and good value",
      text: "The rains turn the hills a deep green and fill the waterfalls. It is the quietest season, with softer rates and a slower pace, and it is the traditional time for Ayurveda. Showers can interrupt drives and viewpoints, so keep your plans flexible and come for rest rather than a packed itinerary.",
    },
    {
      name: "Post-monsoon, October and November",
      tag: "Best for fresh air and clear views",
      text: "The rains ease and the air is washed clean. The landscape is still lush, the views open up and the crowds have not yet arrived. It is a lovely time to visit both Munnar and Thekkady, with occasional evening showers.",
    },
  ],
  places: [
    {
      name: "Munnar",
      text: "A tea-country hill station, cool all year. January to March is best for trekking and clear views, April and May for escaping the heat, and the monsoon for waterfalls and misty tea hills.",
      stay: "Blanket Hotel & Spa and Blanket Riverside Resort & Spa",
      guide: "/seasons/january",
      guideLabel: "Month-by-month guide to Munnar",
    },
    {
      name: "Thekkady",
      text: "Home to the Periyar forest and Kerala's spice gardens. November to March is best for boat cruises, nature walks and wildlife, while the green months suit Ayurveda and quiet breaks.",
      stay: "Blanket Days Resort & Spa",
      guide: "/seasons/thekkady/january",
      guideLabel: "Month-by-month guide to Thekkady",
    },
  ],
  tips: [
    { q: "Which is the best month to visit Kerala?", a: "December and January are the most popular, with cool, dry weather. February and March are also excellent and a little quieter. If you prefer greenery and fewer people, September to November is lovely." },
    { q: "Is it worth visiting Kerala in the monsoon?", a: "Yes, if you want a quiet, green and restful stay. Expect rain on most days, with showers that come and go. It is a good time for Ayurveda, reading by the window and waterfalls, but not for long drives or trekking." },
    { q: "How many days should I plan for Munnar and Thekkady?", a: "Two to three nights in each gives you time for the main sights and a slow day at the resort. The drive between the two takes about four hours, so a stay in both works well as one trip." },
    { q: "Is Munnar cold?", a: "Munnar is cool all year. Winter mornings can be chilly, so bring a warm layer, and a light jacket is handy for evenings even in summer." },
    { q: "When should I book?", a: "Book early for December, January and the Easter and summer school holidays. Outside those periods you will usually find good availability, and booking direct with us gives you the best rate." },
  ],
};
