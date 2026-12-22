"use client";

import { useState } from "react";
import Image from "next/image";
import { attractionPlaces, attractions, type AttractionPlace } from "@/content/attractions";

export default function Attractions() {
  const [place, setPlace] = useState<AttractionPlace>("munnar");
  const [idx, setIdx] = useState(0);
  const current = attractionPlaces.find((p) => p.id === place) ?? attractionPlaces[0];
  const list = attractions[place];

  const choosePlace = (p: AttractionPlace) => {
    setPlace(p);
    setIdx(0);
  };

  return (
    <section id="attractions" className="attr dark" aria-labelledby="attr-title">
      <div className="wrap attr__inner">
        <header className="journal__head">
          <p className="eyebrow eyebrow--gold">Around the resorts</p>
          <h2 id="attr-title" className="h2" data-split>
            Local attractions
          </h2>
        </header>

        <div className="attr__controls">
          <div className="dest-toggle" data-place={place} role="group" aria-label="Choose a destination">
            <span className="dest-toggle__thumb" aria-hidden="true" />
            {attractionPlaces.map((p) => (
              <button key={p.id} type="button" className="dest-toggle__btn" aria-pressed={place === p.id} onClick={() => choosePlace(p.id)}>
                {p.label}
              </button>
            ))}
          </div>
          <p className="attr__intro">{current.intro}</p>
        </div>

        <div className="attr__stage" key={place}>
          <div className="attr__list" role="tablist" aria-orientation="vertical" aria-label={`Attractions near ${current.label}`}>
            {list.map((a, i) => (
              <button
                key={a.name}
                type="button"
                role="tab"
                aria-selected={i === idx}
                className={`attr__item ${i === idx ? "is-on" : ""}`}
                onClick={() => setIdx(i)}
                onMouseEnter={() => setIdx(i)}
                onFocus={() => setIdx(i)}
              >
                <span className="attr__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="attr__item-main">
                  <span className="attr__name">{a.name}</span>
                  <span className="attr__more">
                    <span className="attr__more-in">
                      <span className="story-card__category">{a.tag}</span>
                      <span className="attr__text">{a.text}</span>
                    </span>
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="attr__photo story-card__frame" role="tabpanel">
            {list.map((a, i) => (
              <Image
                key={a.name}
                src={a.image}
                alt={i === idx ? a.alt : ""}
                aria-hidden={i !== idx}
                fill
                sizes="(max-width: 900px) 92vw, 640px"
                placeholder="blur"
                className={i === idx ? "is-on" : ""}
              />
            ))}
            <span className="attr__caption" aria-hidden="true">
              <span className="story-card__category">{list[idx].tag}</span>
              <span className="attr__caption-name">{list[idx].name}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
