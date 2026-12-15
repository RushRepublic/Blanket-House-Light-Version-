import Image from "next/image";
import { img } from "@/content/images";

const statement = "A collection of distinctive stays in the Western Ghats.";

// Scrapbook opener: the statement types itself in word by word at hand-placed angles, with three
// tilted, tape-pinned snapshots scattered beside it — a travel-journal page, not a photo grid.
const snaps = [
  { image: img.introHilltopAerial, caption: "Breakfast above the falls, Munnar" },
  { image: img.introPepperVine, caption: "Pepper vines, Thekkady" },
  { image: img.introCoffeeBlossom, caption: "Coffee in bloom, Munnar" },
];

export default function Intro() {
  return (
    <section id="intro" className="intro" aria-labelledby="intro-title">
      <div className="wrap intro__inner">
        <div className="intro__stage">
          <p className="eyebrow eyebrow--gold">About Blanket Hotels &amp; Resorts</p>
          <h2 id="intro-title" className="intro__statement">
            {statement.split(" ").map((word, i) => (
              <span key={i}>
                <span className="word-w">{word}</span>{" "}
              </span>
            ))}
          </h2>
          <p className="intro__lede" data-fade>
            Spanning Munnar and Thekkady, each resort honours the land and its traditions, for travellers
            seeking wind, water, and wilderness.
          </p>
          <a href="#stays" className="text-link">View our getaways</a>
        </div>

        <div className="intro__scrapbook" aria-hidden="true">
          {snaps.map((s, i) => (
            <figure key={i} className={`intro__snap intro__snap--${i + 1}`}>
              <span className="intro__snap-tape" />
              <span className="intro__snap-photo">
                <Image src={s.image} alt="" fill sizes="(max-width: 900px) 42vw, 18vw" placeholder="blur" />
              </span>
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
