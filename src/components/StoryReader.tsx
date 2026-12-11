"use client";

import { useEffect, useState, type CSSProperties } from "react";

const chapters = [
  { id: "intro", roman: "01", title: "About" },
  { id: "stays", roman: "02", title: "Our resorts" },
  { id: "experiences", roman: "03", title: "Experiences" },
  { id: "moments", roman: "04", title: "A day at Blanket" },
  { id: "journeys", roman: "05", title: "Getting here" },
  { id: "destinations", roman: "06", title: "When to visit" },
  { id: "offers", roman: "07", title: "Offers" },
  { id: "responsible", roman: "08", title: "Responsible tourism" },
  { id: "reviews", roman: "09", title: "Guest reviews" },
  { id: "journal", roman: "10", title: "Journal" },
  { id: "plan", roman: "11", title: "Plan your stay" },
];

export default function StoryReader() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);

      const readingLine = window.innerHeight * 0.42;
      let current = 0;
      chapters.forEach((chapter, index) => {
        const section = document.getElementById(chapter.id);
        if (section && section.getBoundingClientRect().top <= readingLine) current = index;
      });
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <aside className="story-reader" aria-label="Page sections">
      <div className="story-reader__progress" aria-hidden="true">
        <span style={{ "--reading-progress": progress } as CSSProperties} />
      </div>
      <div className="story-reader__current" aria-live="polite">
        <span>{chapters[active].roman}</span>
        <strong>{chapters[active].title}</strong>
      </div>
      <nav className="story-reader__chapters" aria-label="Jump to a section">
        {chapters.map((chapter, index) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className={index === active ? "is-active" : undefined}
            aria-label={`${chapter.roman}: ${chapter.title}`}
            aria-current={index === active ? "location" : undefined}
          >
            <span />
          </a>
        ))}
      </nav>
    </aside>
  );
}
