"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Looping illustrations (the four steps at the foot of every page, the
 * chemistry scenes) animate SVG shapes, which the browser cannot hand to the
 * GPU: every frame restyles and lays out the whole page, about 60 times a
 * second, even while the section is far off screen. This pauses every CSS
 * animation in a section that is not near the view and lets it run again as
 * the section scrolls in. Without JavaScript nothing is paused.
 */
export default function AnimationGate() {
  const path = usePathname();
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const html = document.documentElement;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.classList.toggle("anim-on", e.isIntersecting);
        // only once every section has been measured, so nothing on screen stops for a frame
        html.classList.add("anim-gate");
      },
      { rootMargin: "200px 0px" },
    );
    const sections = Array.from(document.querySelectorAll("section"));
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      html.classList.remove("anim-gate");
      sections.forEach((s) => s.classList.remove("anim-on"));
    };
  }, [path]);
  return null;
}
