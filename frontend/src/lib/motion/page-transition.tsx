"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useIsClient } from "@/hooks/use-is-client";
import { EASE, DUR } from "./easing";

const EXCLUDED_PREFIXES = ["/dashboard", "/admin", "/api"];

function shouldAnimate(pathname: string) {
  return !EXCLUDED_PREFIXES.some((p) => pathname.startsWith(p));
}

/**
 * V5 route transition — crossfade + gold light-sweep overlay.
 * Transform/opacity only; reduced motion and dashboard/admin/api bypass entirely.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const ready = useIsClient();

  // SSR + first client paint stay identical; animate only after motion preference is known.
  const animate = ready && shouldAnimate(pathname) && reduced !== true;

  if (!animate) {
    return <>{children}</>;
  }

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DUR.fast, ease: EASE.luxe }}
          className="relative flex flex-1 flex-col"
        >
          {children}
        </motion.div>
      </AnimatePresence>
      <AnimatePresence>
        <RouteCurtain key={`curtain-${pathname}`} />
      </AnimatePresence>
    </>
  );
}

/**
 * Gold light sweep — a diagonal sheen that crosses the viewport on route
 * change, over a faint obsidian veil so it reads on bright pages too.
 * GPU transform/opacity only; the page beneath stays legible throughout.
 */
function RouteCurtain() {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 0.7, times: [0, 0.2, 0.75, 1], ease: "linear" }}
      aria-hidden
    >
      {/* Faint veil (max ~0.3 via parent ramp) so the sheen reads on bright pages. */}
      <div className="absolute inset-0 bg-[var(--v5-obsidian,#050505)] opacity-30" />
      {/* Diagonal gold sheen band sweeping left to right. */}
      <motion.div
        className="absolute inset-y-[-12%] left-0 w-[42vw] will-change-transform"
        style={{
          skewX: -14,
          filter: "blur(6px)",
          background:
            "linear-gradient(105deg, transparent 0%, color-mix(in srgb, var(--glitz-gold) 35%, transparent) 30%, color-mix(in srgb, var(--glitz-gold) 85%, white) 48%, color-mix(in srgb, var(--glitz-gold) 35%, transparent) 66%, transparent 100%)",
        }}
        initial={{ x: "-60vw" }}
        animate={{ x: "160vw" }}
        transition={{ duration: 0.65, ease: EASE.drama }}
      />
    </motion.div>
  );
}
