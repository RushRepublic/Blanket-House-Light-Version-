"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { monthImages, monthNames, seasons } from "@/content/site";

const seasonFor = (month: number) => seasons.find((s) => s.months.includes(month)) ?? seasons[0];

export default function SeasonGuide() {
  const [month, setMonth] = useState(1);
  const season = seasonFor(month);

  return (
    <div className="seasons">
      <div className="seasons__media" aria-hidden="true">
        {monthImages.map((m, i) => (
          <Image
            key={i}
            src={m.image}
            alt=""
            fill
            sizes="100vw"
            placeholder="blur"
            className={i + 1 === month ? "is-active" : ""}
          />
        ))}
      </div>

      <div className="seasons__body">
        <div className="seasons__top">
          <header className="dest__head">
            <p className="eyebrow eyebrow--gold">The hills through the year</p>
            <h2 id="dest-title" className="h2" data-split>
              A seasonal guide to Munnar &amp; Thekkady
            </h2>
          </header>

          <div className="months" role="tablist" aria-label="Choose a month">
            {monthNames.map((name, i) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={month === i + 1}
                aria-controls="season-panel"
                className="months__tab"
                onClick={() => setMonth(i + 1)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div id="season-panel" role="tabpanel" className="seasons__panel" key={season.id}>
          <div className="seasons__lead">
            <p className="eyebrow eyebrow--light">{monthNames[month - 1]} · {season.name}</p>
            <h3 className="seasons__title">{season.title}</h3>
            <p>{season.summary}</p>
          </div>
          <Link href={`/seasons/${season.id}`} className="text-link text-link--light seasons__read-more">
            Read more about the {monthNames[month - 1]} experience
          </Link>
        </div>
      </div>
    </div>
  );
}
