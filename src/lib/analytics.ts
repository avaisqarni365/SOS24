export const GA_TRACKING_ID = "G-X723SXRK6F";

/** The Google Ads tag (AW-…) from Ads → Goals → Conversions → the conversion's tag setup.
    Empty: only Google Analytics runs, and Ads sees conversions imported from it. */
export const ADS_ID = "";
/** Ads conversion label per event (the part after "AW-…/" in the conversion's send_to). */
export const ADS_LABELS: Partial<Record<"generate_lead" | "phone_click" | "whatsapp_click", string>> = {};

/**
 * Dispatches custom conversion events to Google Analytics 4 (GA4).
 */
export function trackConversion(eventName: string, params?: Record<string, any>) {
  if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
    (window as any).gtag("event", eventName, {
      ...params,
      timestamp: new Date().toISOString(),
    });
    // the same conversion straight to Google Ads, when its tag and a label for this event are set
    const label = ADS_LABELS[eventName as keyof typeof ADS_LABELS];
    if (ADS_ID && label) (window as any).gtag("event", "conversion", { send_to: `${ADS_ID}/${label}` });
  }
}

/**
 * Counts taps on phone and WhatsApp links anywhere on the site (one listener for all of them),
 * so Google Ads can see which ad clicks led to a call or chat. Sends only the link type and the page,
 * never the number. Like trackConversion, it does nothing until the visitor accepted Google Analytics.
 * Returns a function that removes the listener.
 */
export function trackContactClicks(): () => void {
  if (typeof document === "undefined") return () => {};
  const onClick = (e: MouseEvent) => {
    const target = e.target as Element | null;
    const a = target?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a) return;
    const href = a.getAttribute("href") || "";
    let eventName: string | null = null;
    if (/^tel:/i.test(href)) eventName = "phone_click";
    else if (/^(https?:\/\/)?(wa\.me|api\.whatsapp\.com|(www\.)?whatsapp\.com)\//i.test(href) || /^whatsapp:/i.test(href)) {
      eventName = "whatsapp_click";
    }
    if (eventName) trackConversion(eventName, { page_path: window.location.pathname });
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}
