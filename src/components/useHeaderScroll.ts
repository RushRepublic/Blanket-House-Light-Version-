"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Shared by the brand header and every resort header: transparent over the top photo, glass after it,
// hidden once the visitor scrolls down and back as soon as they deliberately scroll up. Tiny
// back-and-forth movements at the end of a smooth scroll are ignored, so it never flickers back by accident.
export function useHeaderScroll() {
  const [scrolled, setScrolled] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    let travel = 0; // distance scrolled in the current direction
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      lastY.current = y;
      setScrolled(y > 12);
      // A page with no photo at the top (marked data-pp-no-hero) always uses the solid, light header.
      setSolid(y > window.innerHeight * 0.75 || !!document.querySelector("[data-pp-no-hero]"));

      if (y < 80) {
        setHidden(false);
        travel = 0;
        return;
      }
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (travel > 10) setHidden(true);
      else if (travel < -60) setHidden(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return { scrolled, solid, hidden };
}
