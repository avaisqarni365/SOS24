import { COMPANY_INFO, LOCATIONS } from "@/data/content-data";
import { SERVICE_PAGES, CITY_PAGES } from "@/data/seo-pages";

export const SITE_URL = "https://sos-abdichtung.de";
export const SITE_NAME = "sos-abdichtung";
import { PARTNER_URL } from "@/lib/partner";
export { PARTNER_URL };
export { FACEBOOK_URL, YOUTUBE_URL, INSTAGRAM_URL, TIKTOK_URL } from "@/lib/social";
import { FACEBOOK_URL, YOUTUBE_URL, INSTAGRAM_URL, TIKTOK_URL } from "@/lib/social";

/** Share preview (WhatsApp, Facebook, LinkedIn, X): JPEG, because not every
    messenger renders WebP previews. */
export const OG_IMAGE = {
  url: "/og-image-v2.jpg",
  width: 1200,
  height: 630,
  alt: "sos-abdichtung: Kellersanierung & Abdichtung ohne Aufgraben, Inhaber Shahzad Mahmood bei der Bohrung für eine Horizontalsperre",
};

export const abs = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** The Essen Google Business Profile on Google Maps (cid from g.page/r/CQzHYAe67UCTEBM). */
export const GOOGLE_PROFILE_URL = LOCATIONS[0].mapsUrl;

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Mo–Fr from 08:00 to the location's closing time, Saturday 09:00–14:00, as in the Google profiles. */
const openingHours = (weekdayCloses: string) => [
  { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: weekdayCloses },
  { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "14:00" },
];

/** The business node shared by every page graph. NAP must match the Google Business Profile. */
export function businessNode() {
  return {
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": BUSINESS_ID,
    name: "sos-abdichtung",
    alternateName: "sos-abdichtung, SchimmelPeter® Partnerbetrieb",
    legalName: `sos-abdichtung, Inh. ${COMPANY_INFO.owner}`,
    description:
      "Bautenschutz-Fachbetrieb für Kellersanierung von innen ohne Aufgraben, Horizontalsperren im Injektionsverfahren, Kellerinnenabdichtung nach WTA, Mauerwerkstrockenlegung und Schimmelpilzsanierung in ganz NRW: Köln, Düsseldorf, Duisburg, Essen, Dortmund, Bochum, Gelsenkirchen, Wuppertal und das Bergische Land.",
    url: SITE_URL,
    telephone: LOCATIONS[0].phoneTel,
    email: COMPANY_INFO.email,
    founder: {
      "@type": "Person",
      name: COMPANY_INFO.owner,
      jobTitle: COMPANY_INFO.title,
      image: `${SITE_URL}/img/gallery/shahzad-mahmood-480.webp`,
    },
    image: `${SITE_URL}/img/gallery/shahzad-mahmood-480.webp`,
    logo: `${SITE_URL}/logo.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_INFO.street,
      addressLocality: "Essen",
      postalCode: "45144",
      addressCountry: "DE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 51.4429,
      longitude: 6.9806,
    },
    priceRange: "€€",
    openingHoursSpecification: openingHours(LOCATIONS[0].weekdayCloses),
    // every city with its own page, plus the state
    areaServed: [
      ...CITY_PAGES.map((c) => ({ "@type": "City", name: c.name, url: abs(`/kellersanierung/${c.slug}/`) })),
      { "@type": "State", name: "Nordrhein-Westfalen" },
    ],
    memberOf: { "@type": "Organization", name: "SchimmelPeter®", url: "https://www.schimmelpeter.de" },
    // the Essen Google Business Profile (its review link is COMPANY_INFO.reviewUrl), so Google ties
    // the site to the profile; the Wuppertal location with its own profile is the department below
    hasMap: GOOGLE_PROFILE_URL,
    department: LOCATIONS.slice(1).map((l) => ({
      "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
      "@id": `${SITE_URL}/#${l.key}`,
      name: `sos-abdichtung ${l.locality}`,
      // the name the Google Business Profile carries for this location
      ...(l.profileName ? { alternateName: l.profileName } : {}),
      url: abs(`/kellersanierung/${l.key}/`),
      telephone: l.phoneTel,
      email: COMPANY_INFO.email,
      image: `${SITE_URL}/img/gallery/shahzad-mahmood-480.webp`,
      address: { "@type": "PostalAddress", streetAddress: l.street, addressLocality: l.locality, postalCode: l.postalCode, addressCountry: "DE" },
      geo: { "@type": "GeoCoordinates", latitude: l.geo.lat, longitude: l.geo.lng },
      hasMap: l.mapsUrl,
      sameAs: [l.mapsUrl, PARTNER_URL],
      priceRange: "€€",
      openingHoursSpecification: openingHours(l.weekdayCloses),
      parentOrganization: { "@id": BUSINESS_ID },
    })),
    sameAs: [GOOGLE_PROFILE_URL, PARTNER_URL, FACEBOOK_URL, YOUTUBE_URL, INSTAGRAM_URL, TIKTOK_URL],
    // the categories of the Google Business Profile, as far as the work is what we do
    knowsAbout: [
      "Bautenschutz",
      "Kellersanierung",
      "Feuchte Kellerwände sanieren",
      "Horizontalsperre",
      "Injektionsverfahren",
      "Mauerwerkstrockenlegung",
      "Bautrocknung",
      "Kellerinnenabdichtung",
      "Schimmelbeseitigung",
      "Schimmelpilzsanierung",
      "Klimaplatten",
      "Wasserschaden im Keller",
      "Feuchtigkeitsmessung",
      "Rissverpressung",
      "Sockelabdichtung",
      "Balkonabdichtung",
    ],
    // the services exactly as listed in the Google Business Profile, each with its page
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Leistungen",
      itemListElement: SERVICE_PAGES.map((p) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: p.serviceName, url: abs(`/leistungen/${p.slug}/`) },
      })),
    },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "de-DE",
    publisher: { "@id": BUSINESS_ID },
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqNode(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
