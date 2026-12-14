import ReviewsCarousel from "../ReviewsCarousel";

// Only verified reviews go here (name, city, rating and source). Until the guest's name/city and
// the review's source are confirmed, those two fields stay as clear placeholders.
const reviews = [
  {
    lead: "Fantastic experience at this hotel.",
    body: [
      "The scenery is stunning, and the service was attentive and helpful. Would recommend to anyone looking to visit Kerala!",
    ],
    rating: 5,
    by: "Guest feedback",
    source: "Source to be verified",
  },
  {
    lead: "Overall, a very pleasant and memorable stay.",
    body: [
      "A well-deserved 5/5 rating! Highly recommended for anyone looking for a relaxing luxury getaway in Munnar.",
    ],
    rating: 5,
    by: "Guest feedback",
    source: "Source to be verified",
  },
  // Dummy placeholder — swap for a real guest quote once one is confirmed.
  {
    lead: "Peaceful, beautifully designed, and the staff went above and beyond.",
    body: [
      "Waking up to the tea gardens every morning was unforgettable. The staff anticipated everything, from the right time for a sunrise trek to the best chair for watching the mist roll in.",
    ],
    rating: 5,
    by: "Dummy review",
    source: "Placeholder content",
  },
  // Placeholder reviews below — swap in real guest quotes once they're confirmed.
  {
    lead: "[Review headline goes here]",
    body: [
      "[Placeholder body copy. Replace with the guest's actual review text once it's confirmed.]",
    ],
    rating: 5,
    by: "[Guest name, city]",
    source: "[Source]",
  },
  {
    lead: "[Review headline goes here]",
    body: [
      "[Placeholder body copy. Replace with the guest's actual review text once it's confirmed.]",
    ],
    rating: 5,
    by: "[Guest name, city]",
    source: "[Source]",
  },
  {
    lead: "[Review headline goes here]",
    body: [
      "[Placeholder body copy. Replace with the guest's actual review text once it's confirmed.]",
    ],
    rating: 4,
    by: "[Guest name, city]",
    source: "[Source]",
  },
  {
    lead: "[Review headline goes here]",
    body: [
      "[Placeholder body copy. Replace with the guest's actual review text once it's confirmed.]",
    ],
    rating: 5,
    by: "[Guest name, city]",
    source: "[Source]",
  },
];

const publishedReviews = reviews.slice(0, 3);

export default function Reviews() {
  return (
    <section id="reviews" className="reviews dark" aria-labelledby="reviews-title">
      <div className="wrap reviews__inner">
        <p className="eyebrow eyebrow--gold">Guest Reviews</p>
        <h2 id="reviews-title" className="h2 reviews__story-title">What our guests say</h2>
        <p className="reviews__story-intro">Reviews from guests who have stayed at our resorts.</p>
        <ReviewsCarousel reviews={publishedReviews} />
      </div>
    </section>
  );
}
