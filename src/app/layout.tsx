import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
// Engine floor first, brand tokens second: the brand must win the :root cascade.
import "@/styles/scrollcraft.css";
import "@/styles/globals.css";
import { SITE_URL, OG_IMAGE } from "@/lib/site";
import MobileContactBar from "@/components/sections/MobileContactBar";
import ConsentBanner from "@/components/consent/ConsentBanner";
import JustifyFit from "@/components/ui/JustifyFit";
import { APPEARANCE_BOOT } from "@/components/navigation/AppearanceMenu";
import { COLOR_BOOT } from "@/lib/tone";
import { I18N_BOOT } from "@/i18n/boot";
import { LanguageProvider } from "@/i18n/LanguageContext";
import HeadingFit from "@/components/ui/HeadingFit";
import LabelFit from "@/components/ui/LabelFit";
import Reveal from "@/components/ui/Reveal";
import AnimationGate from "@/components/ui/AnimationGate";
import GrokLeadBot from "@/components/ai/GrokLeadBot";
import VisitBeacon from "@/components/analytics/VisitBeacon";

// Self-hosted fonts: no request to Google at runtime (DSGVO) and no build-time fetch.
// Upright type only: IBM Plex Sans for headings and text, IBM Plex Mono for
// labels and figures. Latin-ext and Cyrillic come from public/fonts by
// unicode-range (globals.css) and load only when a page needs them.
const plex = localFont({
  src: "../fonts/ibm-plex-sans-latin-wght-normal.woff2",
  // --font-sans (globals.css) puts the Apple system font first, then this
  variable: "--font-plex",
  weight: "100 700",
  display: "swap",
});

const mono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/ibm-plex-mono-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

const latex = localFont({
  src: [
    { path: "../fonts/LM-regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/LM-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/LM-bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-latex",
  display: "swap",
  // no page renders text in it (checked on all sitemap pages), so it must not
  // take 141 KB of high-priority bandwidth from the first paint on every page
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kellersanierung Wuppertal ohne Aufgraben | sos-abdichtung",
    template: "%s",
  },
  description:
    "Kellersanierung Wuppertal ohne Aufgraben: nasse Keller trockenlegen. SchimmelPeter® Partner, kostenlose Messung, 10 Jahre Garantie auf die Arbeit.",
  applicationName: "sos-abdichtung",
  authors: [{ name: "Shahzad Mahmood" }],
  // The GitHub Pages preview (served under a base path) must not be indexed:
  // it would duplicate the real domain. The domain build has no base path.
  robots: process.env.PAGES_BASE_PATH
    ? { index: false, follow: false }
    : { index: true, follow: true, "max-image-preview": "large" },
  formatDetection: { telephone: true },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "sos-abdichtung",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
  icons: { icon: "/icon.svg" },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "google2708c8bddd621795",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="de"
      data-theme="light"
      className={`${plex.variable} ${mono.variable} ${latex.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Google Analytics loads only after consent: see ConsentBanner */}
        {/* theme and text size before first paint (see AppearanceMenu) */}
        <script dangerouslySetInnerHTML={{ __html: APPEARANCE_BOOT }} />
        <script dangerouslySetInnerHTML={{ __html: COLOR_BOOT }} />
        <script dangerouslySetInnerHTML={{ __html: I18N_BOOT }} />
      </head>
      <body className="min-h-screen font-latex">
        <LanguageProvider>
          {children}
          <HeadingFit />
          <LabelFit />
          <JustifyFit />
          <Reveal />
          <AnimationGate />
          <GrokLeadBot />
          <MobileContactBar />
          <ConsentBanner />
          <VisitBeacon />
        </LanguageProvider>
      </body>
    </html>
  );
}
