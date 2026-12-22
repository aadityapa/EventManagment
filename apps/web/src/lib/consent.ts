/**
 * Cookie consent state — client-safe, dependency-free.
 *
 * The visitor's choice lives in localStorage under CONSENT_STORAGE_KEY as
 * "accepted" or "declined" (absent = not asked yet). Analytics load only on
 * "accepted" (see components/analytics/analytics-provider.tsx).
 *
 * Re-opening the banner ("Cookie settings"): call openCookieSettings() from a
 * click handler, or give any link or button the `data-consent-open` attribute
 * (e.g. <a href="/privacy#cookies" data-consent-open>), which also works as a
 * plain link without JavaScript.
 */

export const CONSENT_STORAGE_KEY = "glitz-cookie-consent";
/** Fired on window after the visitor makes or changes a choice (detail: ConsentChoice). */
export const CONSENT_EVENT = "nexyyra:consent";
/** Fired on window to re-open the consent banner. */
export const CONSENT_OPEN_EVENT = "nexyyra:consent-open";

export type ConsentChoice = "accepted" | "declined";

/** The stored choice, or null when the visitor has not chosen (or storage is blocked). */
export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch {
    return null;
  }
}

/** True only after an explicit "Accept". */
export function hasAnalyticsConsent(): boolean {
  return readConsent() === "accepted";
}

/** Persists the choice and tells listeners (analytics) about it. */
export function writeConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    /* storage blocked — the choice still applies for this page view */
  }
  window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_EVENT, { detail: choice }));
}

/** Re-opens the cookie banner so the visitor can change or withdraw a choice ("Cookie settings"). */
export function openCookieSettings(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}

/** Subscribe to consent changes in this tab and others; returns the unsubscribe. */
export function subscribeConsent(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === CONSENT_STORAGE_KEY) onChange();
  };
  window.addEventListener(CONSENT_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

/** Cookies and storage keys set by Google Analytics (_ga, _ga_*, _gid, _gat*) and Hotjar (_hj*). */
const TRACKER_KEY = /^(_ga|_gid|_gat|_hj)/;

/**
 * Deletes the analytics cookies this origin can reach. GA and Hotjar set
 * theirs on the registrable domain, so each cookie is expired for the host
 * and every parent domain (the browser ignores the ones that do not match).
 */
export function clearTrackerStorage(): void {
  const parts = window.location.hostname.split(".");
  const domains = [""];
  for (let i = 0; i < parts.length - 1; i += 1) domains.push(`; domain=.${parts.slice(i).join(".")}`);

  for (const pair of document.cookie.split(";")) {
    const name = pair.split("=")[0]?.trim();
    if (!name || !TRACKER_KEY.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }

  for (const getStore of [() => window.localStorage, () => window.sessionStorage]) {
    try {
      const store = getStore();
      for (const key of Object.keys(store)) if (TRACKER_KEY.test(key)) store.removeItem(key);
    } catch {
      /* storage blocked — nothing stored there either */
    }
  }
}
