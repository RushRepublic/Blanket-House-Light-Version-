import JourneyBackdrop from "../JourneyBackdrop";
import JourneyRoad from "../JourneyRoad";
import { journey } from "@/content/site";

export default function Journeys() {
  return (
    <section id="journeys" className="journey dark" aria-labelledby="journey-title">
      <JourneyBackdrop />

      <div className="wrap journey__grid">
        <header className="journey__head">
          <p className="eyebrow eyebrow--gold">Getting Here</p>
          <h2 id="journey-title" className="h2" data-split>
            Travelling between Munnar &amp; Thekkady
          </h2>
          <p className="journey__intro" data-fade>
            Blanket Riverside and Blanket Hotel &amp; Spa are in Munnar; Blanket Days Resort &amp; Spa is in Thekkady, a
            scenic drive south through tea estates and spice plantations. Many guests combine a stay at both.
          </p>
          <p className="journey__feature" data-fade>
            <span className="eyebrow eyebrow--gold">Featured route</span>
            <span className="journey__feature-title">
              {journey.title}: <em>{journey.subtitle}</em>
            </span>
          </p>
          <div className="journey__ctas" data-fade>
            <a href="#plan" className="btn btn--gold">View route details</a>
            <a href="#plan" className="text-link text-link--light">Plan my own route</a>
          </div>
        </header>

        <JourneyRoad />
      </div>
    </section>
  );
}
