import { CITY_PAGES } from "@/data/seo-pages";
import { MAP_AREAS, MAP_ESSEN, MAP_W } from "@/data/region-map";
import type { ExplorerCity, ExplorerMap, RegionShapes } from "@/components/sections/RegionExplorer";

/*
 * The service-area map, split in two: the frame, labels and town facts go into
 * the page; the municipal outlines (about 95 KB of path data) are served as
 * /region-map.json (src/app/region-map.json/route.ts) and loaded only when the
 * map comes near the screen.
 */

/** Short names where the full one would cover its neighbours on the map. */
const MAP_LABEL: Record<string, string> = { "Mülheim an der Ruhr": "Mülheim", "Wermelskirchen": "Wermelsk." };

/** Office: Niebuhrstraße 46, 45144 Essen. */
const OFFICE = { lat: 51.4466, lng: 6.98 };

/** Road distance and drive time from the office, estimated from the
    straight line (x 1.3 for the roads, 55 km/h on average). */
function drive(geo: { lat: number; lng: number }) {
  const R = 6371;
  const rad = (v: number) => (v * Math.PI) / 180;
  const a =
    Math.sin(rad(geo.lat - OFFICE.lat) / 2) ** 2 +
    Math.cos(rad(OFFICE.lat)) * Math.cos(rad(geo.lat)) * Math.sin(rad(geo.lng - OFFICE.lng) / 2) ** 2;
  const road = 2 * R * Math.asin(Math.sqrt(a)) * 1.3;
  const five = (v: number) => Math.max(5, Math.round(v / 5) * 5);
  return { km: five(road), min: five((road / 55) * 60) };
}

/** The service area on real municipal boundaries: every city with its own page is
    filled and linked, the neighbours give context, a pin marks the office in Essen.
    The frame is fitted to those cities, so a new city page widens the map by itself. */
export function regionData(): { map: ExplorerMap; cities: ExplorerCity[]; shapes: RegionShapes } {
  const pages = new Map(CITY_PAGES.map((c) => [c.slug, c]));
  const linked = MAP_AREAS.filter((a) => a.slug && pages.has(a.slug));
  const xs: number[] = [], ys: number[] = [];
  linked.forEach((a) => Array.from(a.d.matchAll(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g)).forEach((m) => { xs.push(+m[1]); ys.push(+m[2]); }));
  const pad = 36;
  const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, w = Math.max(...xs) + pad - x0, h = Math.max(...ys) + pad - y0;
  // the list follows CITY_PAGES; the map areas carry the outlines
  const cities = CITY_PAGES.flatMap((c) => {
    const a = linked.find((m) => m.slug === c.slug);
    if (!a) return [];
    return [{ slug: c.slug, name: c.name, label: MAP_LABEL[c.name] || c.name, plz: c.plz, districts: c.districts, response: c.responseTime, ...drive(c.geo), cx: a.cx, cy: a.cy }];
  });
  return {
    cities,
    shapes: {
      context: MAP_AREAS.filter((a) => !linked.includes(a)).map((a) => a.d),
      areas: Object.fromEntries(linked.map((a) => [a.slug as string, a.d])),
    },
    map: {
      vb: `${x0.toFixed(0)} ${y0.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}`,
      frame: { x: x0, y: y0, w, h },
      // labels keep the size they had in the old 800-wide map, relative to the frame
      k: w / MAP_W,
      hq: MAP_ESSEN,
    },
  };
}

