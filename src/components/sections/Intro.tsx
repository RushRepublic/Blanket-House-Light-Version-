import Backdrop from "../Backdrop";
import { img } from "@/content/images";

const statement = "Nature-led resorts in Kerala's Western Ghats.";

export default function Intro() {
  return (
    <section id="intro" className="intro dark" aria-labelledby="intro-title">
      <Backdrop image={img.introHilltopAerial} shade="full" parallax={0} />

      <div className="intro__stage wrap">
        <p className="eyebrow eyebrow--gold">About Blanket Hotels &amp; Resorts</p>
        <h2 id="intro-title" className="intro__statement" data-read>
          {statement.split(" ").map((word, i) => (
            <span key={i} className="read-w">
              {word}{" "}
            </span>
          ))}
        </h2>
        <div className="intro__copy">
          <p className="intro__lede">
            Blanket Hotels &amp; Resorts operates three boutique properties in Munnar and Thekkady, Kerala — each set
            directly within forest, riverside or tea-plantation landscapes.
          </p>
          <p>
            Every resort offers nature-based experiences, Ayurveda and wellness treatments, locally sourced dining and
            guided activities, while staying close to Kerala&apos;s forests, rivers and hill country.
          </p>
          <a href="#stays" className="text-link text-link--light">View our resorts</a>
        </div>
      </div>
    </section>
  );
}
