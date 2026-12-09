export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  badge: string;
  shortDesc: string;
  benefits: string[];
  cta: string;
}

export const COMPANY_INFO = {
  name: "sos-abdichtung",
  fullName: "sos-abdichtung, SchimmelPeter® Partnerbetrieb",
  network: "SchimmelPeter® Deutschland",
  owner: "Shahzad Mahmood",
  title: "Inhaber & Bautenschutz-Experte",
  street: "Niebuhrstraße 46",
  city: "45144 Essen",
  operatingRegion: "ganz NRW: Ruhrgebiet, Rheinland & Bergisches Land",
  // the one number (Essen, as in the Impressum) for calls and WhatsApp
  phoneDisplay: "+49 (0)172 2064177",
  phoneTel: "+491722064177",
  email: "info@sos-abdichtung.de",
  // "write a review" on the Essen Google profile (the same link as on the printed card)
  reviewUrl: "https://g.page/r/CQzHYAe67UCTEBM/review",
  whatsappUrl: "https://wa.me/491722064177?text=Hallo%20Herr%20Mahmood%2C%20ich%20habe%20ein%20Feuchtigkeitsproblem%20in%20meinem%20Geb%C3%A4ude%20im%20Raum%20Wuppertal%20(PLZ%2042)%20und%20w%C3%BCnsche%20eine%20kostenlose%20Beratung.",
  certifications: [
    { label: "Geschult bei SchimmelPeter®", desc: "Ausbildung in den SchimmelPeter-Schulungszentren, mehrmals jährlich Weiterbildung" },
    { label: "25 Jahre Produktgarantie", desc: "Garantie des Herstellers SchimmelPeter GmbH auf die Wirksamkeit" },
    { label: "10 Jahre Garantie auf die Arbeit", desc: "Garantie von sos-abdichtung auf die ausgeführten Arbeiten" },
    { label: "SchimmelPeter® Partner", desc: "Bundesweites Qualitätsnetzwerk" },
  ]
};

/**
 * The locations shown on the website, each with its address and phone exactly as in its Google
 * Business Profile: Google trusts a local business whose name, address and phone (NAP) agree
 * everywhere. Essen is the registered office (Impressum). Wuppertal is the location of the
 * Bergisches Land profile, as on the SchimmelPeter partner page. mapsUrl is the profile on Google
 * Maps (its cid, resolved from the g.page review link), profileName the name it carries there
 * (both checked on Google Maps 2026-12-09).
 */
export const LOCATIONS = [
  {
    key: "essen",
    label: "Essen (Sitz)",
    street: "Niebuhrstraße 46",
    postalCode: "45144",
    locality: "Essen",
    phoneDisplay: "+49 (0)172 2064177",
    phoneTel: "+491722064177",
    geo: { lat: 51.4429, lng: 6.9806 },
    mapsUrl: "https://maps.google.com/?cid=10610742105328371468",
    profileName: "SOS-Abdichtung",
    // opening hours as in the Google profile (Mo–Fr; Saturday 09:00–14:00 at both)
    weekdayCloses: "18:00",
    hoursDisplay: "Mo–Fr 08:00–18:00 Uhr · Sa 09:00–14:00 Uhr",
  },
  {
    key: "wuppertal",
    label: "Wuppertal",
    street: "Remscheider Str. 45",
    postalCode: "42369",
    locality: "Wuppertal",
    phoneDisplay: "+49 (0)202 57491115",
    phoneTel: "+4920257491115",
    geo: { lat: 51.2238, lng: 7.1987 },
    mapsUrl: "https://maps.google.com/?cid=9488172034392515214",
    profileName: "Schimmelpeter Wuppertal",
    weekdayCloses: "18:30",
    hoursDisplay: "Mo–Fr 08:00–18:30 Uhr · Sa 09:00–14:00 Uhr",
  },
] as const;

export const COMPANY = {
  ...COMPANY_INFO,
  phoneHref: COMPANY_INFO.phoneTel,
  whatsappNumber: "491722064177",
  serviceAreaSummary: COMPANY_INFO.operatingRegion,
  streetAddress: COMPANY_INFO.street,
  postalCode: "45144",
  addressLocality: "Essen",
  openingHoursDisplay: "Mo–Fr 08:00–18:00 Uhr (Wuppertal bis 18:30 Uhr) · Sa 09:00–14:00 Uhr",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "feuchte-waende",
    icon: "🧱",
    title: "Feuchte Wände & Horizontalsperre",
    badge: "Bestseller",
    shortDesc: "Aufsteigende Bodenfeuchtigkeit dauerhaft stoppen mittels moderner chemischer Injektionstechnik ohne Aufgraben.",
    benefits: [
      "Injektion mit in Paraffin gelöstem Kunststoff",
      "Keine Vortrocknung nötig, Mauerwerk bleibt diffusionsfähig",
      "Keine statische Schwächung des Mauerwerks",
      "Schutz vor Mauersalzen und Ausblühungen"
    ],
    cta: "3D-Verfahren ansehen"
  },
  {
    id: "kellersanierung",
    icon: "🏠",
    title: "Nasse Keller sanieren",
    badge: "Komplett-Sanierung",
    shortDesc: "Umfassende Kellersanierung von innen oder außen: Verwandeln Sie feuchte Lagerräume wieder in trockenen Wohn- & Nutzwert.",
    benefits: [
      "Kellerinnenabdichtung gegen drückendes Wasser",
      "Boden-Wand-Anschluss & Hohlkehlenausbildung",
      "Mineralische Dichtungsschlämmen (MDS)",
      "Klimaregulierende Sanierputzsysteme"
    ],
    cta: "Kellersanierung anfragen"
  },
  {
    id: "schimmelbeseitigung",
    icon: "🛡️",
    title: "Schimmelbeseitigung & Analyse",
    badge: "Gesundheits-Schutz",
    shortDesc: "Schadens- & Ursachenanalyse bei Schimmelbefall. Nachhaltige Beseitigung und Vorbeugung durch zertifizierte Fachleute.",
    benefits: [
      "Messtechnische Ursachenprüfung (Taupunkt/Feuchte)",
      "Sporenabtötung ohne toxische Chlorbelastung",
      "Kalziumsilikat-Innendämmung gegen Kondensat",
      "Rechtssichere Gutachten für Eigentümer & Mieter"
    ],
    cta: "Schimmel-Check buchen"
  },
  {
    id: "rissverpressung",
    icon: "⚡",
    title: "Rissverpressung & Fugenabdichtung",
    badge: "Präzisionstechnik",
    shortDesc: "Elastische oder kraftschlüssige Rissinjektion bei wasserführenden Rissen in Beton und Mauerwerk.",
    benefits: [
      "Hochdruck-Injektion mit PU-Harz / Epoxid",
      "Sofortiger Stopp von fließendem Wassereintritt",
      "Dauerhafte Dehnfähigkeit bei Bauteilbewegungen",
      "Geeignet für WU-Betonkeller & Weiße Wannen"
    ],
    cta: "Rissverpressung anfragen"
  }
];

export const FAQS = [
  {
    q: "Wie erkenne ich, ob mein Keller von aufsteigender Feuchtigkeit betroffen ist?",
    a: "Typisch sind dunkle Feuchteränder im unteren Wandbereich, abblätternde Farbe, aufgequollener Putz, weiße Salzausblühungen, Schimmel an Sockelleisten und ein muffiger Geruch. Steigt die Feuchte gleichmäßig von unten nach oben, spricht vieles für kapillar aufsteigende Feuchte und eine defekte Horizontalsperre. Einzelne, klar abgegrenzte Flecken kommen dagegen meist von Rohrschäden oder Wasser von außen. Sicher ist erst die Messung im Mauerwerk."
  },
  {
    q: "Was sind die häufigsten Ursachen für einen nassen Keller?",
    a: "Meist ist es eine von vier Ursachen: eine defekte Kapillarwassersperre, durch die Bodenfeuchte aufsteigt, eine undichte Vertikalsperre, durch die Wasser seitlich eindringt, ein fehlendes oder defektes Drainagesystem oder Risse und undichte Stellen in Wänden und Boden. Oft wirken mehrere zusammen. Deshalb steht bei uns die Messung vor jedem Angebot."
  },
  {
    q: "Wie funktioniert die Horizontalsperre im Injektionsverfahren?",
    a: "In das feuchte Mauerwerk werden Bohrlöcher im Abstand von bis zu 20 cm gesetzt, eine Vortrocknung ist in der Regel nicht nötig. Dann bringen wir eine genau berechnete Menge des SchimmelPeter-Injektionsmittels ein, eines in Paraffin gelösten Kunststoffs. Er verteilt sich im Injektionsbereich und legt sich als wasserabweisendes Polymer an die Kapillarwände: eine neue Sperrschicht, die aufsteigende Feuchte zuverlässig stoppt. Weil diese Schicht nur wenige Moleküle dick ist, bleiben die Poren offen und die Wand bleibt diffusionsfähig."
  },
  {
    q: "Muss für die Sanierung der Garten oder das Pflaster aufgegraben werden?",
    a: "Nein! Das Injektionsverfahren zur Horizontalsperre und die Kellerinnenabdichtung erfolgen vollständig von der Rauminnenseite. Teure Erdarbeiten, beschädigte Einfahrten oder zerstörte Vorgärten entfallen komplett."
  },
  {
    q: "Wie hoch sind die Kosten für eine Kellersanierung?",
    a: "Die Kosten hängen vom Wandbaustoff (Ziegel, Bruchstein, Beton), der Mauerstärke und dem Durchfeuchtungsgrad ab. Eine Horizontalsperre per Injektion von innen ist deutlich günstiger als eine Außenabdichtung mit Aufgraben. Wir bieten Ihnen nach der kostenlosen Erstmessung ein verbindliches Festpreisangebot."
  },
  {
    q: "Gibt es eine Garantie auf die ausgeführten Arbeiten?",
    a: "Ja, und zwar zweifach. sos-abdichtung gibt Ihnen 10 Jahre Garantie auf die ausgeführten Arbeiten. Zusätzlich garantiert der Hersteller SchimmelPeter GmbH 25 Jahre lang die Wirksamkeit seiner Produkte."
  },
  {
    q: "Bekomme ich die Messergebnisse schriftlich?",
    a: "Ja, immer. Nach jeder Phase erhalten Sie das Protokoll: die Nullmessung mit Messpunktplan, das Injektionsprotokoll, die Kontrollmessungen und das Abnahmeprotokoll mit den Vorher-nachher-Werten. So können Sie den Erfolg der Sanierung jederzeit selbst nachvollziehen."
  }
];

/** The home page's own questions: the firm, the area and the first step. */
export const HOME_FAQS = [
  {
    q: "Welche Abdichtungen führt sos-abdichtung in Essen aus?",
    a: "Kellersanierung von innen, Horizontalsperre im Injektionsverfahren, Kellerinnenabdichtung, Rissverpressung, Schimmelsanierung und Sockelabdichtung, dazu die Abdichtung von Balkonen, Terrassen und Flachdächern. Vor jeder Arbeit steht die kostenlose Feuchtemessung."
  },
  {
    q: "Ich suche eine Abdichtungsfirma in der Nähe: Wo arbeiten Sie?",
    a: "Unser Sitz ist in Essen. Von dort arbeiten wir im ganzen Ruhrgebiet, im Bergischen Land und im Rheinland, unter anderem in Mülheim, Gelsenkirchen, Bochum, Oberhausen, Bottrop, Duisburg, Dortmund, Düsseldorf, Köln und Wuppertal. Für jede Stadt gibt es eine eigene Seite mit den typischen Schäden vor Ort."
  },
  {
    q: "Was ist der Unterschied zwischen Bauwerksabdichtung und Kellersanierung?",
    a: "Bauwerksabdichtung ist der Oberbegriff für alles, was ein Gebäude gegen Wasser schützt: Keller, Sockel, Balkon, Terrasse und Dach. Die Kellersanierung ist ein Teil davon. Sie macht einen bereits feuchten Keller wieder trocken, mit Horizontalsperre, Innenabdichtung und Sanierputz."
  },
  {
    q: "Was kostet die erste Besichtigung?",
    a: "Nichts. Die Besichtigung mit Feuchtemessung ist kostenlos und unverbindlich. Danach wissen Sie, woher die Feuchte kommt, und erhalten auf Wunsch ein schriftliches Angebot zum Festpreis."
  },
  {
    q: "Wie bekomme ich einen Termin für die Feuchtemessung?",
    a: "Rufen Sie an oder schreiben Sie per WhatsApp an 0172 2064177, gern mit Fotos. Einen Termin für die Feuchtemessung können Sie auch direkt online buchen."
  }
];
