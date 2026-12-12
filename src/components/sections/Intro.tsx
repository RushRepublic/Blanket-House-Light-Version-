import Backdrop from "../Backdrop";
import { img } from "@/content/images";

const statement = "Nature-led resorts in Kerala's Western Ghats.";

export default function Intro() {
  return (
    <section id="intro" className="intro" aria-labelledby="intro-title">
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
            Three boutique properties in Munnar and Thekkady, each set directly within forest, riverside or
            tea-plantation landscapes.
          </p>
          <a href="#stays" className="text-link text-link--light">View our resorts</a>
        </div>
      </div>
    </section>
  );
}
