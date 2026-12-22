import { hasAnalyticsConsent } from "@/lib/consent";

/** GA4 property id; anything that is not a well-formed id is ignored (it is injected into a script). */
export const GA_MEASUREMENT_ID: string | null = (() => {
  const id = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-5WS115MZ5E").trim();
  return /^G-[A-Z0-9]{4,20}$/.test(id) ? id : null;
})();

/**
 * Hotjar site id, or null when Hotjar is not configured. Placeholder ids such
 * as `0000000` parse to 0 and count as unset, so Hotjar only ever loads (and
 * is only ever named in the consent banner) when a real id is set.
 */
export const HOTJAR_ID: number | null = (() => {
  const raw = (process.env.NEXT_PUBLIC_HOTJAR_ID ?? "").trim();
  if (!/^\d+$/.test(raw)) return null;
  const id = Number.parseInt(raw, 10);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
})();

/**
 * Only the production site reports into the production GA / Hotjar
 * properties — Vercel previews, LAN IPs and localhost never do.
 */
export const ANALYTICS_HOSTS: ReadonlySet<string> = new Set(["www.nexyyra.com", "nexyyra.com"]);

export function isAnalyticsHost(): boolean {
  return typeof window !== "undefined" && ANALYTICS_HOSTS.has(window.location.hostname);
}

/** True when third-party analytics may run on this page view: production host + explicit consent. */
export function analyticsAllowed(): boolean {
  return isAnalyticsHost() && hasAnalyticsConsent();
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Resolves once the document is actually being shown. A page prerendered by
 * the browser must not count a pageview, stamp consent or mount Hotjar until
 * the visitor navigates to it (`prerenderingchange` fires then).
 */
export function whenActivated(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  const doc = document as Document & { prerendering?: boolean };
  if (!doc.prerendering) return Promise.resolve();
  return new Promise<void>((resolve) => {
    document.addEventListener("prerenderingchange", () => resolve(), { once: true });
  });
}

/** Sends a GA4 event. A no-op without consent, off the production host, or before gtag loads. */
export const trackEvent = (eventName: string, params?: Record<string, unknown>) => {
  if (typeof window === "undefined" || !GA_MEASUREMENT_ID) return;
  if (!analyticsAllowed()) return;
  window.gtag?.("event", eventName, params);
};

const ctaClick = (ctaName: string, location?: string | null) => {
  if (!ctaName) return;
  trackEvent("cta_click", { cta_name: ctaName, ...(location ? { location } : {}) });
};

const pricingView = () => {
  trackEvent("pricing_view");
};

const pricingToggle = (mode: string) => {
  trackEvent("pricing_toggle", { billing_mode: mode });
};

const signupStart = (method = "email") => {
  trackEvent("signup_start", { method });
};

const signupComplete = (method = "email") => {
  trackEvent("signup_complete", { method });
};

const featureClick = (featureName: string, location?: string) => {
  trackEvent("feature_click", { feature_name: featureName, ...(location ? { location } : {}) });
};

const demoRequest = (source?: string) => {
  trackEvent("demo_request", { ...(source ? { source } : {}) });
};

const scrollDepth = (percent: number) => {
  trackEvent("scroll_depth", { percent });
};

/**
 * GA4 recommended "generate_lead" event — fired by submitInquiry() only after
 * the server confirms delivery. Carries the form name, never personal details.
 */
const generateLead = (form: string, eventType?: string) => {
  trackEvent("generate_lead", { form, ...(eventType ? { event_type: eventType } : {}) });
};

export const analytics = {
  ctaClick,
  pricingView,
  pricingToggle,
  signupStart,
  signupComplete,
  featureClick,
  demoRequest,
  scrollDepth,
  generateLead,
};
