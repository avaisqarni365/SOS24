import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCircle, Phone, CalendarCheck } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import HomeSteps from "@/components/sections/HomeSteps";
import OnlineAppointmentBooking from "@/components/sections/OnlineAppointmentBooking";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs, LayerStack, Prose, FaqList, LinkGrid } from "@/components/seo/SubpageParts";
import { ALL_DISTRICTS, districtPage } from "@/data/city-districts";
import { CITY_PAGES } from "@/data/seo-pages";
import { SERVICE_CARDS } from "@/data/services";
import { COMPANY, COMPANY_INFO } from "@/data/content-data";
import { BUSINESS_ID, WEBSITE_ID, abs, businessNode, websiteNode, breadcrumbNode, faqNode, OG_IMAGE } from "@/lib/site";
import { hy } from "@/lib/hyphenate";

export const dynamicParams = false;

/* One page per district, for the towns listed in CITY_DISTRICTS. */
export function generateStaticParams() {
  return ALL_DISTRICTS.map(({ city, d }) => ({ city, district: d.slug }));
}

const find = (params: { city: string; district: string }) => districtPage(params.city, params.district);
/** "Essen-Werden", but "Dortmunder Kreuzviertel" style names stay readable: the h1 carries the wording. */
const cityOf = (slug: string) => CITY_PAGES.find((c) => c.slug === slug)!;

export function generateMetadata({ params }: { params: { city: string; district: string } }): Metadata {
  const page = find(params);
  if (!page) return {};
  const path = `/kellersanierung/${params.city}/${page.slug}/`;
  return {
    title: page.title,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: { title: page.title, description: page.metaDescription, url: path, type: "website", locale: "de_DE", siteName: "sos-abdichtung", images: [OG_IMAGE] },
  };
}

export default function DistrictPage({ params }: { params: { city: string; district: string } }) {
  const page = find(params);
  if (!page) notFound();
  const city = cityOf(params.city);
  const home = city.slug === "essen";
  const place = `${city.name}-${page.name}`;
  const cityPath = `/kellersanierung/${city.slug}/`;
  const path = `${cityPath}${page.slug}/`;
  const termin = `/termin/?ort=${encodeURIComponent(place)}`;
  const whatsapp = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(`Hallo Herr Mahmood, ich habe ein Feuchtigkeitsproblem im Keller in ${place} und wünsche eine kostenlose Feuchtemessung.`)}`;
  const crumbs = [
    { name: "Startseite", path: "/" },
    { name: "Kellersanierung NRW", path: "/kellersanierung/" },
    { name: `Kellersanierung ${city.name}`, path: cityPath },
    { name: page.name, path },
  ];
  const placeId = `${abs(path)}#place`;
  const serviceId = `${abs(path)}#service`;

  const graph = [
    businessNode(),
    websiteNode(),
    {
      "@type": "WebPage",
      "@id": `${abs(path)}#webpage`,
      url: abs(path),
      name: page.title,
      description: page.metaDescription,
      inLanguage: "de-DE",
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${abs(path)}#breadcrumb` },
      mainEntity: { "@id": serviceId },
      about: [{ "@id": serviceId }, { "@id": placeId }],
      primaryImageOfPage: { "@type": "ImageObject", url: abs(OG_IMAGE.url), width: OG_IMAGE.width, height: OG_IMAGE.height },
    },
    { ...breadcrumbNode(crumbs), "@id": `${abs(path)}#breadcrumb` },
    {
      "@type": "Place",
      "@id": placeId,
      name: place,
      geo: { "@type": "GeoCoordinates", latitude: page.geo.lat, longitude: page.geo.lng },
      containedInPlace: { "@type": "City", name: city.name, "@id": `${abs(cityPath)}#city` },
    },
    {
      "@type": "Service",
      "@id": serviceId,
      name: `Kellersanierung ${place}`,
      serviceType: "Kellersanierung",
      description: page.lede,
      url: abs(path),
      provider: { "@id": BUSINESS_ID },
      areaServed: { "@id": placeId },
      offers: { "@type": "Offer", name: `Kostenlose Feuchtemessung vor Ort in ${place}`, price: "0", priceCurrency: "EUR", areaServed: { "@id": placeId } },
    },
    faqNode(page.faqs),
  ];

  const nearby = page.nearby
    .map((slug) => districtPage(city.slug, slug))
    .filter(Boolean)
    .map((d) => ({ href: `${cityPath}${d!.slug}/`, label: `Kellersanierung ${city.name}-${d!.name}`, sub: d!.plz.join(" · ") }));

  return (
    <>
      <JsonLd graph={graph} />
      <Navbar />
      <main id="main">
        <section className="sc-page-top" aria-labelledby="page-title">
          <div className="sc-wrap grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <Breadcrumbs items={crumbs} />
              <h1 id="page-title" className="sc-display mt-6 text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.8rem]">
                {page.h1}
              </h1>
              <p className="sc-lede mt-6 text-ink font-medium">{hy(page.lede)}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={termin} className="btn-shine inline-flex min-h-[48px] items-center rounded-full px-6 text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity">
                  Kostenlose Messung in {page.name} buchen <span aria-hidden="true">&nbsp;→</span>
                </a>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white px-5 text-sm font-bold shadow-xs transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Fotos per WhatsApp</span>
                </a>
                <a href={`tel:${COMPANY_INFO.phoneTel}`} className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-line/20 bg-surface px-6 text-sm font-semibold text-ink hover:border-accent-deep transition-colors">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
              <dl className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-line/12 bg-surface p-4 shadow-sm">
                  <dt className="sc-label text-accent-deep font-bold">Postleitzahl</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-ink tracking-wider">{page.plz.join(" ")}</dd>
                </div>
                <div className="rounded-2xl border border-line/12 bg-surface p-4 shadow-sm sm:col-span-2">
                  <dt className="sc-label text-accent-deep font-bold">Auch in der Nachbarschaft</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink leading-relaxed">{page.around.join(" · ")}</dd>
                </div>
                <div className="rounded-2xl border border-line/12 bg-surface p-4 shadow-sm sm:col-span-3">
                  <dt className="sc-label text-accent-deep font-bold">Unser Betrieb in Essen</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink leading-relaxed">
                    sos-abdichtung, {COMPANY_INFO.street}, 45144 Essen-Frohnhausen. Feuchtemessung in {page.name} in der Regel innerhalb von {city.responseTime}, kostenlos.
                  </dd>
                </div>
              </dl>
            </div>
            <LayerStack layers={page.factors} title={`Warum Keller in ${page.name} feucht werden`} />
          </div>
        </section>

        <section className="surface-bone sc-section">
          <div className="sc-wrap">
            <Prose sections={page.sections} />
          </div>
        </section>

        <section className="sc-section py-10" aria-label={`Kostenlose Messung in ${place}`}>
          <div className="sc-wrap">
            <div className="band-ink flex flex-col gap-6 rounded-3xl border border-line/12 p-7 shadow-lg sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="sc-label font-bold">{home ? "Aus Frohnhausen" : "Aus Essen"} zu Ihnen nach {page.name}</p>
                <h2 className="mt-2 font-editorial text-2xl font-bold leading-tight text-ink sm:text-3xl">Erst messen, dann entscheiden: Die Feuchtemessung ist kostenlos.</h2>
                <p className="mt-2 text-sm font-medium">Danach bekommen Sie ein schriftliches Messprotokoll und einen Festpreis, der sich nicht mehr ändert.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={termin} className="btn-shine inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm font-semibold shadow-sm">
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Termin wählen
                </a>
                <a href={`tel:${COMPANY_INFO.phoneTel}`} className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-line/20 bg-surface px-6 text-sm font-semibold text-ink hover:border-accent-deep transition-colors">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Anrufen
                </a>
              </div>
            </div>
          </div>
        </section>

        <OnlineAppointmentBooking place={place} className="border-y border-slate-200/80 my-2" />

        <section className="surface-bone-2 sc-section">
          <div className="sc-wrap grid gap-12">
            <FaqList faqs={page.faqs} title={`Fragen aus ${page.name}`} />
            <LinkGrid
              title={`Ganz ${city.name}`}
              links={[{ href: cityPath, label: `Kellersanierung ${city.name}`, sub: "Alle Stadtteile, Leistungen und Fragen" }]}
            />
            {nearby.length > 0 && <LinkGrid title={`Weitere Stadtteile in ${city.name}`} links={nearby} />}
            <LinkGrid title={`Leistungen in ${page.name}`} links={SERVICE_CARDS.map((s) => ({ href: `/leistungen/${s.slug}/`, label: s.title }))} />
          </div>
        </section>

        <HomeSteps formHref={termin} />
      </main>
      <Footer />
    </>
  );
}
