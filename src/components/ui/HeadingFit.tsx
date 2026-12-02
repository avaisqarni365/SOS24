"use client";

import { useEffect } from "react";

// Page titles (h1) keep the size the stylesheet gives them: they sit at the
// top of the first screen, so refitting them after load moved the whole hero
// (layout shift 0.06-0.23 on desktop) and shrank the display type to ~37px.
const SELECTOR = "main h2, main .sc-display:not(h1)";

/** smallest sizes a heading may shrink to before it is allowed to wrap */
function minSize(el: HTMLElement) {
  const phone = window.innerWidth < 640;
  if (el.tagName === "H1") return phone ? 24 : 32;
  return phone ? 21 : 26;
}

// set with priority: several heading sizes in the stylesheet are !important
const set = (el: HTMLElement, prop: string, value: string | null) =>
  value === null ? el.style.removeProperty(prop) : el.style.setProperty(prop, value, "important");

function fit(el: HTMLElement) {
  set(el, "font-size", null);
  set(el, "white-space", null);
  const avail = el.clientWidth;
  if (!avail) return; // hidden (an inactive tab): fitted when shown
  set(el, "white-space", "nowrap");
  decide(el, avail, parseFloat(getComputedStyle(el).fontSize), el.scrollWidth);
}

function decide(el: HTMLElement, avail: number, natural: number, need: number) {
  if (need <= avail + 1) return; // already one line
  const size = Math.floor(natural * (avail / need) * 0.98);
  const min = minSize(el);
  if (size >= min) {
    set(el, "font-size", `${size}px`);
  } else {
    // too long for one line at a readable size: wrap, compactly
    set(el, "white-space", null);
    set(el, "font-size", `${Math.max(min, Math.min(natural, min * 1.15))}px`);
  }
}

/**
 * Fits all headings in a few passes. Every read of a size after a style
 * write makes the browser lay out the whole page again, and fitting one
 * heading after the other did that twice per heading (about 110 ms on a
 * slower phone for the home page). So all headings are measured together.
 * A heading whose box changes width once headings go on one line (cards in
 * a grid that sizes its columns by their content) depends on its
 * neighbours; those few are fitted one after another afterwards, as before.
 */
function fitAll(els: HTMLElement[]) {
  els.forEach((el) => {
    set(el, "font-size", null);
    set(el, "white-space", null);
  });
  const avail = els.map((el) => el.clientWidth);
  // hidden (an inactive tab): fitted when shown
  const shown = els.filter((_, i) => avail[i] > 0);
  const room = avail.filter((w) => w > 0);
  shown.forEach((el) => set(el, "white-space", "nowrap"));
  const m = shown.map((el) => ({
    width: el.clientWidth,
    natural: parseFloat(getComputedStyle(el).fontSize),
    need: el.scrollWidth,
  }));
  const later: HTMLElement[] = [];
  shown.forEach((el, i) => {
    if (Math.abs(m[i].width - room[i]) > 1) later.push(el);
    else decide(el, room[i], m[i].natural, m[i].need);
  });
  // back to where the one-by-one fit starts, then each in turn
  later.forEach((el) => set(el, "white-space", null));
  later.forEach(fit);
}

/**
 * Every section heading on one line: a heading that would wrap is set a little
 * smaller until it fits the column, down to a readable minimum; only a
 * heading too long even then wraps. Refits on resize, after the web fonts
 * load, and when the language changes the text.
 */
export default function HeadingFit() {
  useEffect(() => {
    let t = 0;
    const run = () => fitAll(Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)));
    const later = () => {
      window.clearTimeout(t);
      t = window.setTimeout(run, 120);
    };
    run();
    // fonts still on their way: fit again once they are in (already loaded: that run would repeat this one)
    if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(run).catch(() => {});
    window.addEventListener("resize", later);
    window.addEventListener("sos-i18n", later);
    return () => {
      window.removeEventListener("resize", later);
      window.removeEventListener("sos-i18n", later);
      window.clearTimeout(t);
    };
  }, []);
  return null;
}
