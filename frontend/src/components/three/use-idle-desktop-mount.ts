"use client";

import { useEffect, useState } from "react";

type IdleDesktopMountOptions = {
  /** Require a desktop-width viewport (min-width: 1024px). Default true. */
  requireDesktopWidth?: boolean;
  /** Stay disabled when the browser sends the Save-Data hint. Default true. */
  respectSaveData?: boolean;
  /** Mount only after window `load` + an idle callback. Default true. */
  deferUntilIdle?: boolean;
};

/**
 * Shared capability gate for every decorative WebGL mount (logo coin,
 * pavilion, hero knot). True only on hardware that can afford a three.js
 * scene — no reduced motion, ≥4 cores, ≥4 GB device memory when reported —
 * and, with the defaults, only on desktop-width viewports without Save-Data,
 * after the window `load` event plus an idle callback so the scene never
 * competes with the initial render or LCP resources.
 *
 * The thresholds live HERE and nowhere else; a component that needs a looser
 * gate switches an option off rather than copying the checks.
 */
export function useIdleDesktopMount({
  requireDesktopWidth = true,
  respectSaveData = true,
  deferUntilIdle = true,
}: IdleDesktopMountOptions = {}): boolean {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    const desktop =
      !requireDesktopWidth || (window.matchMedia?.("(min-width: 1024px)")?.matches ?? false);
    const memory = (navigator as unknown as { deviceMemory?: number }).deviceMemory;
    const cores = navigator.hardwareConcurrency ?? 4;
    const saveData = respectSaveData
      ? ((navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData ??
        false)
      : false;
    const capable =
      !reduced && desktop && !saveData && (memory === undefined || memory >= 4) && cores >= 4;
    if (!capable) return;

    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (!deferUntilIdle) {
      // Next tick, not synchronously — react-hooks/set-state-in-effect.
      timeoutId = window.setTimeout(() => setEnabled(true), 0);
      return () => window.clearTimeout(timeoutId);
    }

    const schedule = () => {
      // Defer WebGL until the main thread is idle — the static content and
      // the CSS/photo fallback paint first, then the canvas takes over.
      if (w.requestIdleCallback) {
        idleId = w.requestIdleCallback(() => setEnabled(true), { timeout: 4000 });
      } else {
        timeoutId = window.setTimeout(() => setEnabled(true), 2500);
      }
    };

    // Wait for full page load so three.js never contends with LCP resources.
    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      window.removeEventListener("load", schedule);
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [requireDesktopWidth, respectSaveData, deferUntilIdle]);

  return enabled;
}
