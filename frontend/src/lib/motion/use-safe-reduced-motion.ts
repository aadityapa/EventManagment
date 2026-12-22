"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getSnapshot() {
  return typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Hydration-safe reduced-motion flag.
 *
 * framer-motion's `useReducedMotion()` returns `null` on the server but the
 * real preference on the first client render, so any component that renders a
 * different tree (or different initial styles) from it produces a hydration
 * mismatch. React does not patch mismatched attributes, which left server
 * `style="opacity:0"` in place forever for reduced-motion visitors.
 *
 * This hook returns `false` on the server AND during hydration (so both trees
 * match), then re-renders with the live preference and follows changes.
 */
export function useSafeReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
