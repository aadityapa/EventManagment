"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { GA_MEASUREMENT_ID, HOTJAR_ID, whenActivated } from "@/lib/analytics";
import {
  CONSENT_OPEN_EVENT,
  CONSENT_STORAGE_KEY,
  clearTrackerStorage,
  openCookieSettings,
  readConsent,
  writeConsent,
  type ConsentChoice,
} from "@/lib/consent";

// Re-exported for callers that already import from here; prefer "@/lib/consent".
export { openCookieSettings, readConsent };

/** True when GA or Hotjar was injected into this document (consent given earlier in this page view). */
function trackersLoaded() {
  return Boolean(document.getElementById("google-analytics-inline") || document.getElementById("hotjar-init"));
}

/**
 * Cookie banner (August look). Accept and Decline carry equal weight, and the
 * close button never consents: on first view it records "declined"; when the
 * banner was re-opened from "Cookie settings" it closes without changing the
 * stored choice.
 *
 * Withdrawal is as easy as consent: openCookieSettings() or any
 * `[data-consent-open]` element re-opens this banner. Declining after an
 * accept stops GA at once, deletes the _ga / _hj cookies, and reloads so no
 * tracker script stays resident in the page.
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState<ConsentChoice | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const focusOnOpen = useRef(false);

  // First visit: show the banner once the page is really on screen.
  useEffect(() => {
    let timer: number | undefined;
    let cancelled = false;
    void whenActivated().then(() => {
      if (cancelled || readConsent()) return;
      timer = window.setTimeout(() => setVisible(true), 1200);
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  // "Cookie settings": the footer link calls openCookieSettings(); plain
  // `[data-consent-open]` anchors are intercepted here.
  useEffect(() => {
    const open = () => {
      setCurrent(readConsent());
      focusOnOpen.current = true;
      setVisible(true);
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest("[data-consent-open]")) return;
      event.preventDefault();
      openCookieSettings();
    };
    window.addEventListener(CONSENT_OPEN_EVENT, open);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener(CONSENT_OPEN_EVENT, open);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (!visible || !focusOnOpen.current) return;
    focusOnOpen.current = false;
    panelRef.current?.focus();
  }, [visible]);

  const choose = async (value: ConsentChoice) => {
    await whenActivated();

    if (value === "declined") {
      const loaded = trackersLoaded();
      if (GA_MEASUREMENT_ID) (window as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
      clearTrackerStorage();
      if (loaded) {
        try {
          window.localStorage.setItem(CONSENT_STORAGE_KEY, "declined");
        } catch {
          /* storage blocked */
        }
        // Scripts already running cannot be unloaded; a fresh page view starts without them.
        window.location.reload();
        return;
      }
    }

    writeConsent(value);
    setCurrent(value);
    setVisible(false);
  };

  // The close button never grants consent.
  const reopened = current !== null;
  const close = () => {
    if (reopened) setVisible(false);
    else void choose("declined");
  };

  if (!visible) return null;

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed bottom-0 left-0 right-0 z-[9998] border-t border-[var(--glitz-border)] bg-[var(--glitz-glass)] p-4 backdrop-blur-xl safe-bottom md:bottom-4 md:left-4 md:right-auto md:max-w-md md:rounded-xl md:border md:shadow-lg"
    >
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-primary">Analytics cookies</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {HOTJAR_ID === null
              ? "With your permission, Google Analytics shows us how the site is used. Nothing loads until you choose. "
              : "With your permission, Google Analytics shows us how the site is used and Hotjar records clicks, taps and scrolling. Nothing loads until you choose. "}
            {current ? `Current choice: ${current}. ` : null}
            <Link href="/privacy" className="text-[var(--glitz-gold)] underline-offset-2 hover:underline">Privacy Policy</Link>.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void choose("accepted")}
              className="btn-gold-metallic rounded-lg px-4 py-2 text-xs font-semibold tap-target"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => void choose("declined")}
              className="btn-gold-metallic rounded-lg px-4 py-2 text-xs font-semibold tap-target"
            >
              Decline
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={close}
          className="tap-target shrink-0 rounded-lg p-1 text-muted hover:text-primary"
          aria-label={reopened ? "Close cookie settings without changing your choice" : "Decline analytics cookies and close"}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
