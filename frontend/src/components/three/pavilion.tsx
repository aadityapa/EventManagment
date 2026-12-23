"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { BrandImage } from "@/brand/primitives/brand-image";
import { HudCaption } from "@/components/effects/hud-caption";
import { BRAND_IMAGES, brandImageById, imageAlt } from "@/brand/data/imagery";

/* Mandap/décor photography, pinned by stable Drive id — "Ivory draped
   reception stage with floral arch, chandeliers, white rose pillars and a
   coral loveseat"; never a named venue, and no other homepage pick. */
const FALLBACK_IMAGE = brandImageById("19U-aj1LF3a0WFAyfavaGmVx8kAg45-X-", BRAND_IMAGES.venues[1]);

/**
 * Static composition shown on mobile, low-end hardware, reduced motion and
 * while the 3D scene loads. This IS the phone experience, so it is styled as
 * a finished piece: one photograph in a gold hairline frame with a
 * measuring-line caption beneath — jewellery in a display case.
 */
function PavilionFallback() {
  return (
    <div className="flex h-full w-full flex-col">
      <div className="relative min-h-0 flex-1 border border-[var(--glitz-gold)]/35 bg-[var(--glitz-surface)] p-2 sm:p-3">
        <div className="relative h-full w-full overflow-hidden border border-[var(--glitz-border)]">
          <BrandImage
            src={FALLBACK_IMAGE}
            alt={imageAlt(FALLBACK_IMAGE)}
            fill
            sizes="(max-width: 1024px) 92vw, 960px"
            className="object-cover"
          />
        </div>
      </div>
      <HudCaption text="THE BUILD · DESIGNED AND ASSEMBLED BY ONE TEAM" />
    </div>
  );
}

const PavilionCanvas = dynamic(
  () => import("./pavilion-canvas").then((m) => m.PavilionCanvas),
  { ssr: false, loading: PavilionFallback }
);

/**
 * Scroll-assembled golden pavilion. The real three.js scene mounts only on
 * capable DESKTOP devices; everyone else gets the framed-photo composition.
 *
 * Perf (same contract as LogoCoin): three.js is only fetched on desktop-width
 * viewports, and only after the window `load` event + an idle callback — it
 * never competes with the initial render or contributes to mobile TBT/LCP.
 */
export function Pavilion() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    const desktop = window.matchMedia?.("(min-width: 1024px)")?.matches ?? false;
    const memory = (navigator as unknown as { deviceMemory?: number }).deviceMemory;
    const cores = navigator.hardwareConcurrency ?? 4;
    const saveData =
      (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData ?? false;
    const capable =
      !reduced && desktop && !saveData && (memory === undefined || memory >= 4) && cores >= 4;
    if (!capable) return;

    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const schedule = () => {
      // Defer WebGL until the main thread is idle — the section's text and
      // the framed photo paint first, then the 3D stage takes over.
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
  }, []);

  if (!enabled) return <PavilionFallback />;

  return (
    <div className="h-full w-full" aria-hidden>
      <PavilionCanvas />
    </div>
  );
}
