"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "framer-motion";
import { BRAND_LOGO_ASSETS } from "@/components/branding/logo";
import { trackEvent } from "@/lib/analytics";
import { SITE_CONFIG } from "@/lib/constants";
import { EASE } from "@/lib/motion";

export { LOADER_STORAGE_KEY, hasSeenPremiere } from "@/components/effects/premiere-storage";
import { LOADER_STORAGE_KEY, LEGACY_LOADER_KEY } from "@/components/effects/premiere-storage";

/** First-visit cinematic intro — 2s luxury arrival counter */
export const LOADER_DURATION_MS = 2000;
export const LOADER_HANDOFF_MS = 1420;
/** Legacy-compat export (old zoom phase length); kept so the public API is unchanged. */
export const LOADER_ZOOM_MS = 1150;
export const LOADER_CROSSFADE_MS = 500;

/** The counter completes just before the handoff — never slows it down. */
const COUNTER_MS = LOADER_HANDOFF_MS - 80;

const CINEMATIC = EASE.silk;

type Props = {
  onHandoff: () => void;
  onComplete: () => void;
  onSkip?: () => void;
};

export function useLoaderSound() {
  return () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("glitz:loader-sound-ready"));
    }
  };
}

/**
 * Cinematic arrival loader — 2s sequence:
 * monogram shimmers in · gold counter ticks 0→100 · hairline fills ·
 * brief hold · the overlay parts upward as the page is handed off.
 *
 * The counter is time-driven (eased over the pre-handoff window), never tied
 * to real asset loading, so the handoff timings are identical to before.
 */
export function UniverseLoader({ onHandoff, onComplete, onSkip }: Props) {
  const reducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(true);
  const counterRef = useRef<HTMLSpanElement>(null);
  const counterAnim = useRef<ReturnType<typeof animate> | null>(null);

  const persistSeen = useCallback(() => {
    try {
      localStorage.setItem(LOADER_STORAGE_KEY, "1");
      sessionStorage.setItem(LOADER_STORAGE_KEY, "1");
      sessionStorage.setItem(LEGACY_LOADER_KEY, "1");
    } catch {
      /* storage blocked */
    }
  }, []);

  const finish = useCallback(() => {
    persistSeen();
    trackEvent("premiere_complete");
    setMounted(false);
    onComplete();
  }, [onComplete, persistSeen]);

  const skip = useCallback(() => {
    trackEvent("premiere_skip");
    // Stop the tween first or its next onUpdate frame overwrites the "100".
    counterAnim.current?.stop();
    if (counterRef.current) counterRef.current.textContent = "100";
    onSkip?.();
    onHandoff();
    setExiting(true);
    window.setTimeout(finish, 160);
  }, [onSkip, onHandoff, finish]);

  useEffect(() => {
    // null = unresolved (SSR / first paint); only skip once we know preference.
    if (reducedMotion === true) {
      persistSeen();
      onComplete();
      return;
    }
    if (reducedMotion === null) return;

    // Time-driven counter — writes straight to the DOM node so the 60fps tick
    // never re-renders the React tree.
    const counter = animate(0, 100, {
      duration: COUNTER_MS / 1000,
      ease: CINEMATIC,
      onUpdate: (value) => {
        if (counterRef.current) {
          counterRef.current.textContent = String(Math.round(value));
        }
      },
    });
    counterAnim.current = counter;

    const handoffTimer = window.setTimeout(() => {
      onHandoff();
      setExiting(true);
    }, LOADER_HANDOFF_MS);

    const completeTimer = window.setTimeout(finish, LOADER_DURATION_MS);

    return () => {
      counter.stop();
      window.clearTimeout(handoffTimer);
      window.clearTimeout(completeTimer);
    };
  }, [reducedMotion, onHandoff, onComplete, finish, persistSeen]);

  // Always render the same shell during hydration; preference is applied in effect.
  if (reducedMotion === true) return null;

  return (
    <AnimatePresence mode="wait">
      {mounted && (
        <motion.div
          key="cinematic-intro-v3"
          role="dialog"
          aria-label={`${SITE_CONFIG.shortName} opening sequence`}
          aria-live="polite"
          aria-busy={!exiting}
          className="premiere-loader fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-black transform-gpu will-change-transform"
          initial={{ y: 0, opacity: 1 }}
          animate={exiting ? { y: "-100%", opacity: 0 } : { y: 0, opacity: 1 }}
          transition={{ duration: LOADER_CROSSFADE_MS / 1000, ease: EASE.portal }}
        >
          <p className="sr-only">
            {SITE_CONFIG.shortName} — {SITE_CONFIG.tagline}
          </p>

          {/* Static obsidian vignette — a faint warm pool of light, never animated. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 72% 54% at 50% 42%, rgba(216,178,106,0.07) 0%, transparent 62%), radial-gradient(ellipse 120% 80% at 50% 110%, rgba(216,178,106,0.04) 0%, transparent 55%)",
            }}
          />

          <button
            type="button"
            onClick={skip}
            className="absolute right-4 top-4 z-[10] min-h-[44px] rounded-full border border-[var(--gold)]/35 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--gold)]/90 transition-colors hover:border-[var(--gold)] hover:text-[#fff8eb] sm:right-6"
          >
            Skip Intro
          </button>

          {/* Center column drifts up and fades slightly ahead of the overlay parting. */}
          <motion.div
            className="relative z-[2] flex max-w-[min(92vw,480px)] flex-col items-center px-6 text-center transform-gpu will-change-transform"
            initial={{ y: 0, opacity: 1 }}
            animate={exiting ? { y: -48, opacity: 0 } : { y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: CINEMATIC }}
          >
            {/* Monogram shimmers in — opacity/scale only. */}
            <motion.div
              className="relative mb-10 w-full overflow-visible transform-gpu"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: CINEMATIC }}
            >
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[-26%] rounded-full transform-gpu"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(216,178,106,0.26) 0%, transparent 68%)",
                }}
                initial={{ opacity: 0, scale: 0.82 }}
                animate={{ opacity: [0, 0.85, 0.5], scale: [0.82, 1.12, 1.02] }}
                transition={{ duration: 1.25, ease: CINEMATIC, delay: 0.15 }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element -- transparent base64 SVG logo */}
              <img
                src={BRAND_LOGO_ASSETS.loader}
                alt={`${SITE_CONFIG.shortName} gold monogram logo`}
                width={280}
                height={280}
                fetchPriority="high"
                className="relative z-[1] mx-auto max-h-[clamp(110px,24vw,190px)] w-auto max-w-full object-contain transform-gpu"
              />
            </motion.div>

            {/* Large thin gold counter — DOM-driven, decorative to screen readers. */}
            <motion.div
              aria-hidden="true"
              className="flex items-baseline justify-center font-[family-name:var(--font-cinzel)] text-[var(--glitz-gold)] transform-gpu"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: CINEMATIC, delay: 0.2 }}
            >
              <span
                ref={counterRef}
                className="inline-block w-[3ch] text-right text-[clamp(3.25rem,8vw,5.5rem)] font-normal leading-none tabular-nums tracking-[0.02em]"
              >
                0
              </span>
              <span className="ml-2 text-[clamp(0.8125rem,1.5vw,1.0625rem)] leading-none text-[var(--glitz-gold)]/60">
                %
              </span>
            </motion.div>

            {/* 1px gold hairline fills in step with the counter. */}
            <motion.div
              aria-hidden="true"
              className="mt-7 h-px w-[min(260px,56vw)] overflow-hidden bg-[var(--glitz-gold)]/15"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: CINEMATIC, delay: 0.2 }}
            >
              <motion.div
                className="h-full w-full origin-left transform-gpu will-change-transform"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(216,178,106,0.55), var(--glitz-gold))",
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: COUNTER_MS / 1000, ease: CINEMATIC }}
              />
            </motion.div>

            <motion.p
              className="mt-6 text-[10px] font-medium uppercase tracking-[0.35em] text-[var(--glitz-gold)]/70"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: CINEMATIC, delay: 0.4 }}
            >
              Preparing the experience
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export const LuxuryLoader = UniverseLoader;
