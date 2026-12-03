import { COMPANY_INFO } from "@/data/content-data";
import { hy } from "@/lib/hyphenate";

/**
 * The review page's body, the same for every Google profile: one button, then the four steps a
 * customer sees on the phone, and three questions that help with the text. The page never
 * proposes the wording or the stars; the review is the customer's own.
 */
const STEPS: { title: string; text: string }[] = [
  {
    title: "Auf den Knopf tippen",
    text: "Google öffnet sich direkt mit dem Bewertungsfenster. Fragt Google nach einer Anmeldung, melden Sie sich mit Ihrem Google-Konto an.",
  },
  {
    title: "Sterne wählen",
    text: "Tippen Sie auf die Zahl der Sterne, die Sie für richtig halten.",
  },
  {
    title: "Zwei, drei Sätze schreiben",
    text: "In Ihren eigenen Worten. Die drei Fragen unten helfen, wenn Ihnen der Anfang fehlt.",
  },
  {
    title: "Auf „Posten“ tippen",
    text: "Fertig. Wenn Sie möchten, fügen Sie vorher noch ein Foto hinzu.",
  },
];

/** A QR code per Google profile, so a customer reading this on a computer can
    open the review on the phone they are signed in with (public/img/qr). */
const QR: Record<string, string> = {
  [COMPANY_INFO.reviewUrl]: "/img/qr/google-bewertung-essen.svg",
  "https://g.page/r/CY7iwt0xwqyDECE/review": "/img/qr/google-bewertung-bergisches-land.svg",
};

export default function ReviewSteps({ reviewUrl, place }: { reviewUrl: string; place: string }) {
  const questions = [
    "Was war das Problem? Zum Beispiel ein feuchter Keller, Schimmel oder ein Riss in der Wand.",
    `Was haben wir gemacht und wo? Zum Beispiel Kellersanierung oder Schimmelsanierung in ${place}, gern mit Stadtteil.`,
    "Wie war es für Sie? Beratung, Termin, Sauberkeit und Ergebnis.",
  ];
  return (
    <>
      <a
        href={reviewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-shine mt-7 inline-flex min-h-[52px] items-center rounded-full px-7 text-lg font-semibold"
      >
        Jetzt bei Google bewerten <span aria-hidden="true" className="ml-2">→</span>
      </a>
      <p className="mt-3 text-sm text-[var(--ink-soft)]">{hy("Der Link öffnet Google. Sie brauchen dafür ein Google-Konto.")}</p>
      {QR[reviewUrl] ? (
        // on a phone the button is the way; the code is for a computer screen
        <div className="mt-6 hidden items-center gap-5 rounded-2xl border border-[var(--line)] p-4 sm:flex">
          <img src={QR[reviewUrl]} width={160} height={160} alt="QR-Code zur Google-Bewertung" className="shrink-0 rounded-lg" />
          <p className="text-[1.0625rem] leading-normal">
            <strong>Sie lesen am Computer?</strong>{" "}
            {hy("Halten Sie die Kamera Ihres Handys auf den Code. Dann öffnet sich die Bewertung direkt auf dem Handy, mit dem Sie bei Google angemeldet sind.")}
          </p>
        </div>
      ) : null}

      <h2 className="sc-display mt-12 text-2xl sm:text-3xl">So geht es, in vier Schritten</h2>
      <ol className="mt-5 grid gap-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] font-semibold"
            >
              {i + 1}
            </span>
            <div>
              <h3 className="text-lg font-semibold leading-snug">{s.title}</h3>
              <p className="mt-1 text-[1.0625rem] leading-normal text-[var(--ink-soft)]">{hy(s.text)}</p>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="sc-display mt-12 text-2xl sm:text-3xl">Drei Fragen als Hilfe für Ihren Text</h2>
      <ol className="mt-4 grid gap-2 pl-5 text-[1.0625rem] leading-normal" style={{ listStyle: "decimal" }}>
        {questions.map((q) => (
          <li key={q}>{hy(q)}</li>
        ))}
      </ol>

      <a
        href={reviewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex min-h-[44px] items-center font-semibold underline underline-offset-2"
      >
        Zur Bewertung bei Google <span aria-hidden="true" className="ml-1">→</span>
      </a>

      <p className="mt-8 text-[1.0625rem] leading-normal">
        {hy("Schreiben Sie bitte ganz offen. Wenn etwas nicht gepasst hat, sagen Sie es uns gern auch direkt: ")}
        <a href={`tel:${COMPANY_INFO.phoneTel}`} className="font-semibold underline underline-offset-2">
          {COMPANY_INFO.phoneDisplay}
        </a>
        .
      </p>
      <p className="mt-3 pb-16 text-sm text-[var(--ink-soft)]">
        {hy("Wir bitten jeden Kunden um eine Bewertung und bieten dafür keine Gegenleistung an. So verlangt es Google, und so ist es fair.")}
      </p>
    </>
  );
}
