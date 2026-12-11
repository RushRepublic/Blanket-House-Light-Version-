import Backdrop from "../Backdrop";
import NewsletterForm from "../NewsletterForm";
import { img } from "@/content/images";
import { site } from "@/content/site";

export default function Plan() {
  return (
    <section id="plan" className="plan dark" aria-labelledby="plan-title">
      <Backdrop image={img.planRiversideNight} shade="left" parallax={0.18} />
      <div className="wrap plan__grid">
        <div>
          <p className="eyebrow eyebrow--gold">Book Your Stay</p>
          <h2 id="plan-title" className="h2 plan__title" data-split>
            Plan your stay with us
          </h2>
          <p className="plan__lede" data-fade>
            Check availability and rates online, or contact us directly and our team will help you plan your visit.
          </p>
          <div className="plan__ctas" data-fade>
            <a href="#book" className="btn btn--gold">Check dates and rates</a>
            <a href="#plan" className="btn btn--line-light">Shape my journey</a>
          </div>
          <p className="plan__contact">
            {site.phone} · {site.email}
          </p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}
