"use client";

import { gsap, ScrollTrigger, SplitText, useGSAP, EASE } from "@/lib/gsap";

/*
  All scroll animation for the homepage lives here. Sections stay server-rendered and only carry
  data attributes or class names; this component reads them after load:

  data-split      heading rises line by line
  data-fade       block fades up
  data-parallax   background photo drifts at a different speed (value = strength)
  data-lands      forest → river → hills sequence (pinned)
  data-route      journey line draws itself
  data-map        map contours, route and pins draw in
  data-drift      photo-wall columns move at different speeds

  Visitors who ask for reduced motion get the finished page with no movement.

  Three motion registers, by chapter type — named here so a new section reaches for the right
  one on purpose rather than drifting toward "whatever felt fine while I was building it":

  - ARRIVAL   (Hero, the Stays chapter openers, Landscapes): the slowest, largest reveals —
              1.5–2.4s or scrub-driven, EASE ("expo.out"). These are the chapters that open a
              new world; they're allowed to take their time.
  - DISCOVERY (Experiences, Moments, Journal, the shared [data-split]/[data-fade] defaults): a
              brisker 1.1–1.5s with a small stagger (0.08–0.12), same EASE. Content arriving in
              a believable sequence, not a single large gesture.
  - PRACTICAL (Offers, Plan/contact): deliberately undecorated — no bespoke choreography here at
              all, just the shared [data-fade]/[data-split] defaults inherited like any other
              block. The absence of extra motion *is* the register: these chapters pause to
              speak plainly.

  A map pin "dropping" (back.out) is an intentional exception — a distinct physical gesture that
  doesn't belong to the arrival/discovery/practical scale above.
*/
export default function ScrollEffects() {
  useGSAP(() => {
    // Belt-and-braces: in dev, React mounts this component, tears it down, then mounts it again
    // (Strict Mode's double-invoke check). If any ScrollTrigger from that first pass is still
    // registered when the pinned sections below are recreated, GSAP's internal bookkeeping for
    // stacked `pin: true` triggers can end up reading a stale array slot and throw deep inside
    // ScrollTrigger. Clearing anything left over before building this instance's triggers avoids it.
    ScrollTrigger.getAll().forEach((st) => st.kill());

    // Journeys road: stop/landmark positions come from the path's own geometry, so they need
    // placing unconditionally (even for reduced-motion visitors, who skip the scrub animation
    // below entirely) — otherwise they'd sit stacked at the SVG's origin.
    const route = document.querySelector<SVGSVGElement>("[data-route]");
    const routePath = route?.querySelector<SVGPathElement>(".journey-road__path");
    if (route && routePath) {
      const total = routePath.getTotalLength();
      const place = (el: Element | null, at: number) => {
        if (!el) return;
        const pt = routePath.getPointAtLength(at * total);
        el.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      };
      route.querySelectorAll<SVGGElement>(".journey-road__stop, .journey-road__mark").forEach((el) => {
        place(el, parseFloat(el.dataset.at || "0"));
      });
      place(route.querySelector(".journey-road__car"), 1);
      routePath.style.strokeDasharray = `${total}`;
      routePath.style.strokeDashoffset = "0";
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 900px)",
      },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;

        /* ---------- Shared effects ---------- */

        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.3,
                stagger: 0.09,
                ease: EASE,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              }),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
          gsap.from(el, {
            y: 40,
            autoAlpha: 0,
            duration: 1.2,
            ease: EASE,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = parseFloat(el.dataset.parallax || "0.15") * 100;
          gsap.fromTo(
            el,
            { yPercent: -amount / 2 },
            {
              yPercent: amount / 2,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        /* ---------- [arrival] Hero: photo sinks and darkens, title lifts away ---------- */
        gsap
          .timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })
          .to(".hero__media", { yPercent: 25, scale: 1.1, ease: "none" }, 0)
          .to(".hero__shade", { opacity: 0.9, ease: "none" }, 0)
          .to(".hero__content", { yPercent: -25, autoAlpha: 0, ease: "none" }, 0);

        /* ---------- [arrival] Intro: the statement types itself in word by word at hand-placed
           angles, like it's being set on the page; the snapshots land one at a time just after,
           each dropping in at its own tilt as if just pinned to the journal page. */
        const words = gsap.utils.toArray<HTMLElement>(".intro .word-w");
        gsap.from(words, {
          autoAlpha: 0,
          y: 16,
          rotate: (i) => (i % 2 === 0 ? -6 : 6),
          duration: 0.6,
          stagger: 0.05,
          ease: "back.out(1.7)",
          scrollTrigger: { trigger: ".intro__statement", start: "top 85%", once: true },
        });
        gsap.utils.toArray<HTMLElement>(".intro__snap").forEach((snap, i) => {
          gsap.from(snap, {
            autoAlpha: 0,
            y: 60,
            rotate: 0,
            duration: 0.9,
            delay: i * 0.18,
            ease: "back.out(1.6)",
            scrollTrigger: { trigger: ".intro__scrapbook", start: "top 82%", once: true },
          });
        });

        /* ---------- [arrival] Landscapes: a window opens, then forest → river → hills ---------- */
        const lands = document.querySelector<HTMLElement>("[data-lands]");
        if (lands) {
          lands.classList.add("lands--anim");
          const slides = gsap.utils.toArray<HTMLElement>(".lands__slide", lands);
          // The same crossfade sequence, just compressed into far less forced scroll distance on
          // phones — on desktop each extra 110% of viewport height reads as a deliberate pause,
          // but stacked three slides deep on a phone already short on patience it's just more
          // scrolling for the same animation.
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: lands,
              start: "top top",
              end: `+=${slides.length * (desktop ? 110 : 60)}%`,
              pin: true,
              scrub: true,
              anticipatePin: 1,
            },
          });
          tl.fromTo(
            slides[0].querySelector(".lands__img"),
            { clipPath: "inset(26% 32% 26% 32% round 20px)" },
            { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 },
          )
            .fromTo(slides[0].querySelector(".lands__img img"), { scale: 1.35 }, { scale: 1, duration: 1 }, 0)
            .from(slides[0].querySelector(".lands__text"), { yPercent: 30, autoAlpha: 0, duration: 0.5 }, 0.45);

          slides.slice(1).forEach((slide, i) => {
            const at = 1.4 + i * 1.4;
            tl.to(slides[i].querySelector(".lands__text"), { yPercent: -40, autoAlpha: 0, duration: 0.4 }, at)
              .fromTo(slide, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, at)
              .fromTo(slide.querySelector(".lands__img img"), { scale: 1.3, yPercent: 10 }, { scale: 1, yPercent: 0, duration: 1 }, at)
              .from(slide.querySelector(".lands__text"), { yPercent: 40, autoAlpha: 0, duration: 0.5 }, at + 0.5);
          });
          tl.to({}, { duration: 0.4 }); // short hold on the last landscape
        }

        /* ---------- [discovery] Experiences: tall photo cards rise into place over the mountain view ---------- */
        const cards = gsap.utils.toArray<HTMLElement>(".exp-card");
        // Heading and text arrive as soon as the section enters, so the photo never shows on its own.
        gsap.from(".exp__head > *", {
          y: 40,
          autoAlpha: 0,
          duration: 1.2,
          stagger: 0.08,
          ease: EASE,
          scrollTrigger: { trigger: ".exp", start: "top 85%", once: true },
        });
        if (cards.length) {
          const mid = (cards.length - 1) / 2;
          gsap.from(cards, {
            yPercent: 40,
            rotate: (i) => (i - mid) * 2.5,
            autoAlpha: 0,
            duration: 1.5,
            stagger: 0.1,
            ease: EASE,
            scrollTrigger: { trigger: ".exp", start: "top 60%", once: true },
          });
          cards.forEach((card) => {
            gsap.fromTo(card.querySelector("img"), { yPercent: -6 }, {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
            });
          });
        }

        /* ---------- [arrival] Stays: sticky chapters; the one beneath sinks back ---------- */
        const chapters = gsap.utils.toArray<HTMLElement>(".chapter");
        chapters.forEach((chapter, i) => {
          const next = chapters[i + 1];
          if (next && desktop) {
            // As the next resort slides over, this one dims under a dark veil. (No more scale-down
            // here: now that each chapter is its own bordered card, shrinking the photo revealed
            // the card's background colour peeking around the inside edge, reading as a glitchy
            // "zoom out" rather than the intended recede-into-the-background effect.)
            // (A veil's opacity animates smoothly; animating a CSS brightness filter caused flicker.)
            gsap
              .timeline({ scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true } })
              .fromTo(chapter.querySelector(".chapter__dim"), { opacity: 0 }, { opacity: 0.45, ease: "none" }, 0);
          }
          gsap
            .timeline({ scrollTrigger: { trigger: chapter, start: "top 60%", once: true } })
            .from(chapter.querySelector(".chapter__media img"), { scale: 1.25, duration: 2.4, ease: EASE }, 0)
            .from(chapter.querySelectorAll(".chapter__main > *"), { y: 50, autoAlpha: 0, duration: 1.2, stagger: 0.08, ease: EASE }, 0.15)
            .from(chapter.querySelector(".chapter__ghost"), { xPercent: 15, autoAlpha: 0, duration: 2.2, ease: EASE }, 0);
        });

        /* ---------- [discovery] Photo wall: columns drift at different speeds ---------- */
        gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((col) => {
          const drift = parseFloat(col.dataset.drift || "10");
          gsap.fromTo(col, { yPercent: -drift / 2 }, {
            yPercent: drift / 2,
            ease: "none",
            scrollTrigger: { trigger: ".moments", start: "top bottom", end: "bottom top", scrub: true },
          });
        });
        gsap.from(".moments__head-inner > *", {
          y: 50,
          autoAlpha: 0,
          stagger: 0.12,
          duration: 1.3,
          ease: EASE,
          scrollTrigger: { trigger: ".moments", start: "top 70%", once: true },
        });

        /* ---------- [discovery] Reveals for the sections after the photo wall: the head arrives first,
           then the controls and content, each fading up as it enters (same feel as the sections above). ---------- */
        const reveal = (targets: string, trigger: string, opts: { start?: string; stagger?: number; y?: number } = {}) => {
          const els = gsap.utils.toArray<HTMLElement>(targets);
          if (!els.length) return;
          gsap.from(els, {
            y: opts.y ?? 40,
            autoAlpha: 0,
            duration: 1.2,
            stagger: opts.stagger ?? 0.1,
            ease: EASE,
            scrollTrigger: { trigger, start: opts.start ?? "top 82%", once: true },
          });
        };
        // Photo album: the book, then its controls
        // (the book's own wrapper already fades in by CSS as soon as the page loads, so the album itself is what rises on scroll)
        reveal(".moments-book__stage", ".moments-book", { start: "top 88%", y: 60 });
        reveal(".moments-book__controls, .moments-book__hint", ".moments-book__controls", { start: "top 95%", stagger: 0.12, y: 24 });
        // Seasonal guide
        reveal(".dest__head > .eyebrow, .dest-toggle", ".dest__head", { start: "top 85%" });
        reveal(".seasons .months", ".seasons .months", { start: "top 92%", y: 30 });
        reveal(".seasons__panel", ".seasons__panel", { start: "top 90%" });
        // Around the resorts
        reveal(".attr__inner .journal__head > .eyebrow", ".attr__inner .journal__head", { start: "top 88%" });
        reveal(".attr__controls", ".attr__controls", { start: "top 92%", y: 30 });
        reveal(".attr__stage", ".attr__stage", { start: "top 90%", y: 50 });
        // Guest reviews
        reveal(".tac__head > *", ".tac__head", { start: "top 85%", stagger: 0.12 });
        // Journal: the small label and filters (the title and cards already animate)
        reveal("#journal .journal__head > .eyebrow, #journal .journal__filters", "#journal .journal__head", { start: "top 88%", y: 30 });
        // Footer
        reveal(".footer__grid > *", ".footer__grid", { start: "top 92%", stagger: 0.12, y: 30 });
        reveal(".footer__legal", ".footer__legal", { start: "top 98%", y: 20 });

        /* ---------- [discovery] Journal: cards fade up into place ---------- */
        gsap.from(".story-card", {
          y: 40,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1.1,
          ease: EASE,
          scrollTrigger: { trigger: ".journal__carousel", start: "top 80%", once: true },
        });

        /* ---------- [arrival] Journeys: desktop-only pin — the section holds still while the road draws
           itself, the car drives Munnar → Thekkady, and the backdrop crossfades to each stop
           (stop/landmark placement already happened above, unconditionally). On mobile the road
           is hidden entirely (see globals.css) and there's nothing to animate, so skipping the
           pin there too avoids forcing an extra, pointless scroll distance on phones. ---------- */
        if (route && routePath && desktop) {
          const total = routePath.getTotalLength();
          const car = route.querySelector<SVGGElement>(".journey-road__car");
          routePath.style.strokeDashoffset = `${total}`;

          const stopAts = Array.from(route.querySelectorAll<SVGGElement>(".journey-road__stop")).map((el) =>
            parseFloat(el.dataset.at || "0"),
          );
          // A stop "owns" the car until it's closer to the next one than to itself.
          const switchPoints = stopAts.slice(1).map((at, i) => (stopAts[i] + at) / 2);
          const bgImages = Array.from(document.querySelectorAll<HTMLElement>(".journey__bg-img"));
          let activeStop = 0;

          const proxy = { t: 0 };
          gsap.to(proxy, {
            t: 1,
            ease: "none",
            scrollTrigger: { trigger: ".journey", start: "top top", end: "+=160%", pin: true, scrub: true, anticipatePin: 1 },
            onUpdate: () => {
              routePath.style.strokeDashoffset = `${total * (1 - proxy.t)}`;

              const next = switchPoints.filter((p) => proxy.t >= p).length;
              if (next !== activeStop) {
                activeStop = next;
                bgImages.forEach((img, i) => img.classList.toggle("is-active", i === activeStop));
              }

              if (!car) return;
              const d = Math.min(0.999, proxy.t);
              const pt = routePath.getPointAtLength(d * total);
              const ahead = routePath.getPointAtLength((d + 0.001) * total);
              const angle = Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * (180 / Math.PI);
              car.setAttribute("transform", `translate(${pt.x} ${pt.y}) rotate(${angle})`);
            },
          });
        }

        /* ---------- Map: contours sketch in, then the route, then the pins drop ---------- */
        const map = document.querySelector<HTMLElement>("[data-map]");
        if (map) {
          gsap
            .timeline({ scrollTrigger: { trigger: map, start: "top 75%", once: true } })
            .fromTo(map.querySelectorAll(".map__contours path"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.4, stagger: 0.03, ease: "power2.out" })
            .from(map.querySelectorAll(".map__reserve"), { autoAlpha: 0, duration: 1 }, 0.8)
            .fromTo(map.querySelector(".map__route"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 1.2)
            .from(map.querySelectorAll(".map__pin"), { y: -30, autoAlpha: 0, duration: 0.9, stagger: 0.18, ease: "back.out(2)" }, 1.6);
        }

        return () => {
          lands?.classList.remove("lands--anim");
          document.querySelector("[data-road]")?.classList.remove("is-live");
        };
      },
    );

    // Journal background follows the story in the middle of the screen (works with or without motion).
    // Created after the pinned sections above it, so its positions include their extra scroll length.
    // Measure every trigger in page order, so ones set up early still account for the pinned sections above them.
    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    // Recalculate positions once web fonts and images have changed the layout. Guarded so a
    // refresh fired after this instance has already unmounted (e.g. React Strict Mode's
    // mount → unmount → mount dance in dev) can't run against reverted ScrollTriggers.
    let cancelled = false;
    const onReady = () => !cancelled && ScrollTrigger.refresh();
    document.fonts?.ready.then(onReady);
    window.addEventListener("load", onReady, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", onReady);
      mm.revert();
    };
  });

  return null;
}
