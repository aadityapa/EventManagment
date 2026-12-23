"use client";

import dynamic from "next/dynamic";
import { Logo } from "@/components/branding/logo";
import { useIdleDesktopMount } from "./use-idle-desktop-mount";

/** CSS coin-spin fallback — shown while WebGL loads or on low-end devices. */
function LogoCoinFallback() {
  return (
    <div className="logo3d">
      <div className="logo3d__spinner">
        <div className="logo3d__face logo3d__face--front">
          <Logo variant="image" href={undefined} priority className="luxury-hero__logo" />
        </div>
        <div className="logo3d__face logo3d__face--back">
          <Logo variant="image" href={undefined} className="luxury-hero__logo" />
        </div>
      </div>
    </div>
  );
}

const LogoCoinCanvas = dynamic(
  () => import("./logo-coin-canvas").then((m) => m.LogoCoinCanvas),
  { ssr: false, loading: LogoCoinFallback }
);

/**
 * 3D rotating brand logo. Uses a real three.js coin on capable DESKTOP devices,
 * falls back to the CSS coin spin on mobile / low-end hardware / reduced motion.
 *
 * Perf: three.js (~500 KiB) is only fetched on desktop-width viewports, and only
 * after the window `load` event + an idle callback — it never competes with the
 * initial render or contributes to mobile TBT/LCP.
 */
export function LogoCoin() {
  const enabled = useIdleDesktopMount();

  if (!enabled) return <LogoCoinFallback />;

  return (
    <div className="logo3d-canvas" aria-hidden>
      <LogoCoinCanvas />
    </div>
  );
}
