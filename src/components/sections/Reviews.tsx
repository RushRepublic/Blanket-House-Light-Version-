import ReviewsCarousel from "../ReviewsCarousel";

const reviews = [
  {
    lead: "The best balance of forest adventure and calm.",
    body: [
      "We stayed at Blanket Days expecting a slow-paced family trip and were pleasantly surprised by how much there was to do right on the grounds. Combined with great food and genuinely kind staff, it's a stay we'd happily recommend to family and friends.",
    ],
    rating: 5,
    by: "Rithisha",
  },
  {
    lead: "Everything you hope for in a Munnar stay.",
    body: [
      "Away from the busy town roads, this hotel feels serene and welcoming from the start. The rooms are cosy and well-designed, and the food is delicious. Blanket Hotel & Spa was definitely a place to genuinely rest, take in the scenery, and let the outside world fade away.",
    ],
    rating: 5,
    by: "Ashraf Mohammed",
  },
  {
    lead: "A completely authentic side of southern India.",
    body: [
      "We wanted to experience Kerala's forests without sacrificing comfort, and Blanket Days delivered beyond expectations. Our Ayurveda treatment was easily one of the most relaxing afternoons we've had on holiday. Thoughtful activities, wonderful meals, and views you simply never get tired of looking at.",
    ],
    rating: 5,
    by: "Melina Rosario",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="reviews dark" aria-labelledby="reviews-title">
      <div className="wrap reviews__inner">
        <p className="eyebrow eyebrow--gold">Traveller Tales</p>
        <h2 id="reviews-title" className="h2 reviews__story-title">Words from our guests</h2>
        <p className="reviews__story-intro">Thoughts and experiences from travellers who have stayed with us recently.</p>
        <ReviewsCarousel reviews={reviews} />
      </div>
    </section>
  );
}
