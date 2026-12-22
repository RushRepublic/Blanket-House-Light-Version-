import ResortReviews from "../ResortReviews";
import { resortReviews } from "@/content/tripadvisor";

export default function Reviews() {
  return (
    <section id="reviews" className="reviews dark" aria-labelledby="reviews-title">
      <div className="wrap reviews__inner">
        <p className="eyebrow eyebrow--gold">Traveller Tales</p>
        <h2 id="reviews-title" className="h2 reviews__story-title">Words from our guests</h2>
        <p className="reviews__story-intro">Thoughts and experiences from travellers who have stayed with us recently.</p>
        <ResortReviews resorts={resortReviews} />
      </div>
    </section>
  );
}
