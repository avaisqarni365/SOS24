"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** The small labels above headings that must stay on one line. */
const SELECTOR = ".sc-label, .hero-film__k";
/** never smaller than this, so a label stays readable (7.5px set the hero label at 8.5px on phones) */
const MIN_PX = 10;

/**
 * Shrinks the labels that overflow (letter-spacing first, then size) until
 * they fit their box. All labels are measured together and only the few that
 * overflow take further steps, each step for all of them at once: measuring
 * one label after another made the browser lay out the page again for every
 * label.
 */
function fitAll(els: HTMLElement[]) {
  els.forEach((el) => {
    el.style.removeProperty("font-size");
    el.style.removeProperty("letter-spacing");
    el.style.removeProperty("white-space");
  });
  const box = els.map((el) => el.clientWidth);
  let todo = els
    .map((el, i) => ({ el, box: box[i], size: 0, spacing: 0 }))
    .filter((t) => t.box && t.el.scrollWidth > t.box + 1);
  todo.forEach((t) => {
    const cs = getComputedStyle(t.el);
    t.size = parseFloat(cs.fontSize);
    t.spacing = parseFloat(cs.letterSpacing) || 0;
  });
  for (let i = 0; i < 16 && todo.length; i++) {
    todo = todo.filter((t) => {
      if (t.spacing > t.size * 0.04) t.spacing *= 0.75;
      else if (t.size > MIN_PX) t.size = Math.max(MIN_PX, t.size * 0.95);
      else return false;
      // the stylesheet sets label sizes with !important, so the fit must too
      t.el.style.setProperty("letter-spacing", `${t.spacing.toFixed(2)}px`, "important");
      t.el.style.setProperty("font-size", `${t.size.toFixed(2)}px`, "important");
      return true;
    });
    todo = todo.filter((t) => t.el.scrollWidth > t.box + 1);
  }
  // still too long at the smallest readable size: two lines read better than tiny type
  const long = els.filter((el, i) => box[i] && el.scrollWidth > box[i] + 1);
  long.forEach((el) => el.style.setProperty("white-space", "normal", "important"));
}

/**
 * Keeps every small label on a single line where it can: on narrow screens, or in a
 * longer translation, it tightens the label first, and only wraps it when even
 * MIN_PX would not fit.
 * Runs on load, when fonts arrive, on resize, after a page change and when
 * the language changes.
 */
export default function LabelFit() {
  const path = usePathname();
  useEffect(() => {
    let frame = 0;
    const run = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => fitAll(Array.from(document.querySelectorAll<HTMLElement>(SELECTOR))));
    };
    run();
    document.fonts?.ready.then(run);
    window.addEventListener("resize", run);
    // the page translation swaps the label texts in place
    const mo = new MutationObserver(run);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-text"] });
    const late = window.setTimeout(run, 1200);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", run);
      mo.disconnect();
      window.clearTimeout(late);
    };
  }, [path]);
  return null;
}
