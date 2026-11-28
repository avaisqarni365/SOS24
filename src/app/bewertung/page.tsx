import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/SubpageParts";
import { COMPANY_INFO } from "@/data/content-data";
import { abs, businessNode, websiteNode, breadcrumbNode, OG_IMAGE } from "@/lib/site";
import { hy } from "@/lib/hyphenate";
import ReviewSteps from "@/components/seo/ReviewSteps";

const TITLE = "Bewertung schreiben: Ihre Erfahrung | sos-abdichtung";
const DESCRIPTION =
  "Wir haben bei Ihnen gearbeitet? Schreiben Sie in einer Minute eine ehrliche Google-Bewertung und helfen Sie anderen Hausbesitzern bei der Suche.";
const PATH = "/bewertung/";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website", locale: "de_DE", siteName: "sos-abdichtung", images: [OG_IMAGE] },
};

/**
 * One short address to say, print and send: sos-abdichtung.de/bewertung. Every customer gets
 * the same page and the same button (Google does not allow sending only happy customers on),
 * and nothing is offered in return.
 */
export default function BewertungPage() {
  const crumbs = [
    { name: "Startseite", path: "/" },
    { name: "Bewertung schreiben", path: PATH },
  ];
  return (
    <>
      <JsonLd graph={[businessNode(), websiteNode(), { ...breadcrumbNode(crumbs), "@id": `${abs(PATH)}#breadcrumb` }]} />
      <Navbar />
      <main id="main">
        <section className="sc-page-top" aria-labelledby="page-title">
          <div className="sc-wrap max-w-3xl">
            <Breadcrumbs items={crumbs} />
            <h1 id="page-title" className="sc-display mt-6">
              Ihre Bewertung <em>hilft anderen Hausbesitzern.</em>
            </h1>
            <p className="sc-lede mt-5">
              {hy("Wir haben bei Ihnen gearbeitet? Dann freuen wir uns über Ihre ehrliche Bewertung bei Google. Sie dauert etwa eine Minute.")}
            </p>
            <ReviewSteps reviewUrl={COMPANY_INFO.reviewUrl} place="Essen" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
