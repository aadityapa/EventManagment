"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { Hotjar } from "@/components/analytics/hotjar";
import { ScrollDepthTracker } from "@/components/analytics/scroll-depth-tracker";
import { analytics, analyticsAllowed, HOTJAR_ID, whenActivated } from "@/lib/analytics";
import { subscribeConsent } from "@/lib/consent";

const INTERACTION_EVENTS = ["pointerdown", "keydown", "touchstart", "wheel", "scroll"] as const;

/**
 * Arms the deferred activation: first user interaction, or idle a few seconds
 * after `load`, whichever comes first. Returns the teardown.
 */
function scheduleActivation(activate: () => void) {
  let idleId: number | undefined;
  let timeoutId: number | undefined;
  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };

  const scheduleAfterLoad = () => {
    timeoutId = window.setTimeout(() => {
      if (w.requestIdleCallback) {
        idleId = w.requestIdleCallback(activate, { timeout: 3000 });
      } else {
        activate();
      }
    }, 3500);
  };

  for (const evt of INTERACTION_EVENTS) {
    window.addEventListener(evt, activate, { once: true, passive: true });
  }

  if (document.readyState === "complete") {
    scheduleAfterLoad();
  } else {
    window.addEventListener("load", scheduleAfterLoad, { once: true });
  }

  return () => {
    for (const evt of INTERACTION_EVENTS) {
      window.removeEventListener(evt, activate);
    }
    window.removeEventListener("load", scheduleAfterLoad);
    if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
  };
}

/**
 * Third-party analytics loader.
 *
 * - Nothing loads until the visitor presses "Accept" in the cookie banner
 *   (India DPDP Act: consent needs a clear affirmative action). A later
 *   "Decline" unmounts everything; the banner also clears the cookies.
 * - Nothing loads off the production hostnames (www.nexyyra.com /
 *   nexyyra.com), so previews and localhost never report into the live
 *   property, and nothing loads while the page is only being prerendered.
 * - Hotjar mounts only when NEXT_PUBLIC_HOTJAR_ID is a real id.
 * - Scripts are deferred to the first interaction or idle after `load`, so
 *   gtag/Hotjar never compete with page load.
 *
 * Also owns one delegated click listener for `[data-cta]` (name) and
 * `[data-cta-location]`, so server components can be tracked without onClick.
 */
export function AnalyticsProvider() {
  const [ready, setReady] = useState(false);
  const allowed = useSyncExternalStore(subscribeConsent, analyticsAllowed, () => false);

  // Delegated CTA tracking. trackEvent is a no-op without consent, so this is harmless early.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const el = target.closest<HTMLElement>("[data-cta]");
      if (el?.dataset.cta) analytics.ctaClick(el.dataset.cta, el.dataset.ctaLocation);
    };
    document.addEventListener("click", onClick, { passive: true });
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (ready || !allowed) return;

    let cancelled = false;
    let teardown: (() => void) | undefined;

    // Prerendered documents wait for activation before the timers even start.
    void whenActivated().then(() => {
      if (cancelled) return;
      teardown = scheduleActivation(() => setReady(true));
    });

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, [ready, allowed]);

  if (!ready || !allowed) return null;

  return (
    <>
      <GoogleAnalytics />
      {HOTJAR_ID !== null && <Hotjar />}
      <ScrollDepthTracker />
    </>
  );
}
