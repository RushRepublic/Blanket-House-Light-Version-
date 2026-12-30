"use client";

import { useEffect, useRef } from "react";

// The page's own scrollbar, drawn on top of the content with no track behind it.
// The browser's real page scrollbar is hidden in globals.css, because a native one always reserves a strip
// that shows the page background. This thumb floats over the page, appears while scrolling or when the
// pointer goes to the right edge, and can be dragged. Phones and tablets keep their own scroll indicator.
export default function PageScrollbar() {
  const thumb = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = thumb.current;
    if (!el) return;
    const root = document.documentElement;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let dragging = false;
    let grab = 0; // where on the thumb the pointer took hold

    const metrics = () => {
      const view = window.innerHeight;
      const total = root.scrollHeight;
      const h = Math.max(56, (view * view) / total);
      return { view, total, h, travel: view - h, max: total - view };
    };
    const place = () => {
      const m = metrics();
      if (m.max <= 2) {
        el.style.display = "none";
        return;
      }
      el.style.display = "block";
      el.style.height = `${m.h}px`;
      el.style.transform = `translateY(${(window.scrollY / m.max) * m.travel}px)`;
    };
    const show = () => {
      el.classList.add("is-on");
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (!dragging && !el.matches(":hover")) el.classList.remove("is-on");
      }, 900);
    };

    const onScroll = () => {
      place();
      show();
    };
    const onMove = (e: MouseEvent) => {
      if (e.clientX >= window.innerWidth - 16) show();
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      grab = e.clientY - el.getBoundingClientRect().top;
      el.setPointerCapture(e.pointerId);
      el.classList.add("is-drag");
      e.preventDefault();
    };
    const onDrag = (e: PointerEvent) => {
      if (!dragging) return;
      const m = metrics();
      const top = Math.min(Math.max(e.clientY - grab, 0), m.travel);
      window.scrollTo(0, m.travel ? (top / m.travel) * m.max : 0);
    };
    const onUp = (e: PointerEvent) => {
      dragging = false;
      el.classList.remove("is-drag");
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      show();
    };

    place();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", place);
    window.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onDrag);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    const ro = new ResizeObserver(place);
    ro.observe(document.body);
    return () => {
      clearTimeout(hideTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", place);
      window.removeEventListener("mousemove", onMove);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onDrag);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="page-scrollbar" aria-hidden="true">
      <div ref={thumb} className="page-scrollbar__thumb" />
    </div>
  );
}
