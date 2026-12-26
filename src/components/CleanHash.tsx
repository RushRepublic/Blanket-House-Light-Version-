"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Section links such as "#top", "#stays" or "/#book" scroll the page but also leave "#top" in the
// address bar. A hash is never sent to the server, so .htaccess or a redirect can't remove it;
// this removes it in the browser once the jump has started. The scroll position is kept.
export default function CleanHash() {
  const pathname = usePathname();

  useEffect(() => {
    const strip = () => {
      if (!window.location.href.includes("#")) return;
      const clean = window.location.pathname + window.location.search;
      window.history.replaceState(window.history.state, "", clean);
    };
    const later = () => window.setTimeout(strip, 250);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (a && a.getAttribute("href")?.includes("#")) later();
    };

    later();
    window.addEventListener("hashchange", strip);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", strip);
      document.removeEventListener("click", onClick);
    };
  }, [pathname]);

  return null;
}
