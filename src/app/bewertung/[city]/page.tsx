import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ReviewSteps from "@/components/seo/ReviewSteps";
import { COMPANY_INFO } from "@/data/content-data";
import { CITY_PAGES } from "@/data/seo-pages";
import { hy } from "@/lib/hyphenate";

/* The Google profile for the Bergisches Land (postcodes 42…) has its own review link; every
   other town belongs to the Essen profile. Same rule as reviewRegion_ in backend/shared/Shared.js. */
const REVIEW_URL_BERGISCH = "https://g.page/r/CY7iwt0xwqyDECE/review";
const reviewUrlFor = (plz: string[]) => ((plz[0] || "").startsWith("42") ? REVIEW_URL_BERGISCH : COMPANY_INFO.reviewUrl);

export function generateStaticParams() {
  return CITY_PAGES.map((c) => ({ city: c.slug }));
}

/* One review page per town, sent to customers by link only: not in the sitemap, not in the
   menu, not for search engines. */
export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const page = CITY_PAGES.find((c) => c.slug === params.city);
  if (!page) return {};
  return {
    title: `Bewertung schreiben: ${page.name} | sos-abdichtung`,
    description: `Wir haben bei Ihnen in ${page.name} gearbeitet? Schreiben Sie in einer Minute eine ehrliche Google-Bewertung und helfen Sie anderen Hausbesitzern.`,
    alternates: { canonical: `/bewertung/${page.slug}/` },
    robots: { index: false, follow: false },
  };
}

export default function BewertungCityPage({ params }: { params: { city: string } }) {
  const page = CITY_PAGES.find((c) => c.slug === params.city);
  if (!page) notFound();
  return (
    <>
      <Navbar />
      <main id="main">
        <section className="sc-page-top" aria-labelledby="page-title">
          <div className="sc-wrap max-w-3xl">
            <h1 id="page-title" className="sc-display mt-6">
              Ihre Bewertung <em>hilft anderen Hausbesitzern in {page.name}.</em>
            </h1>
            <p className="sc-lede mt-5">
              {hy(`Wir haben bei Ihnen in ${page.name} gearbeitet? Dann freuen wir uns über Ihre ehrliche Bewertung bei Google. Sie dauert etwa eine Minute.`)}
            </p>
            <ReviewSteps reviewUrl={reviewUrlFor(page.plz)} place={page.name} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
