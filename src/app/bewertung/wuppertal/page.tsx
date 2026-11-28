import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ReviewSteps from "@/components/seo/ReviewSteps";
import { hy } from "@/lib/hyphenate";

const TITLE = "Bewertung schreiben: Wuppertal | sos-abdichtung";
const PATH = "/bewertung/wuppertal/";
/* The Google profile for the Wuppertal region has its own review link. */
const REVIEW_URL = "https://g.page/r/CY7iwt0xwqyDECE/review";

/* Sent to customers by link only: not in the sitemap, not in the menu, not for search engines. */
export const metadata: Metadata = {
  title: TITLE,
  description: "Wir haben bei Ihnen in Wuppertal oder im Bergischen Land gearbeitet? Schreiben Sie in einer Minute eine ehrliche Google-Bewertung.",
  alternates: { canonical: PATH },
  robots: { index: false, follow: false },
};

export default function BewertungWuppertalPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <section className="sc-page-top" aria-labelledby="page-title">
          <div className="sc-wrap max-w-3xl">
            <h1 id="page-title" className="sc-display mt-6">
              Ihre Bewertung <em>hilft anderen Hausbesitzern.</em>
            </h1>
            <p className="sc-lede mt-5">
              {hy("Wir haben bei Ihnen in Wuppertal oder im Bergischen Land gearbeitet? Dann freuen wir uns über Ihre ehrliche Bewertung bei Google. Sie dauert etwa eine Minute.")}
            </p>
            <ReviewSteps reviewUrl={REVIEW_URL} place="Wuppertal" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
