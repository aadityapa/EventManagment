"use client";

import type { CSSProperties, ReactNode } from "react";
import { useSafeReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type GlintFrameProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Clips the frosted band to the 3px margin between the case edge and the
 * inner gold hairline (the classic two-layer mask "border only" trick), so
 * the backdrop-blur frosts just the frame — never the photo behind it.
 */
const FRAME_BAND_MASK: CSSProperties = {
  padding: "3px",
  maskImage: "linear-gradient(#fff 0 0), linear-gradient(#fff 0 0)",
  maskClip: "content-box, border-box",
  maskComposite: "exclude",
  WebkitMaskImage: "linear-gradient(#fff 0 0), linear-gradient(#fff 0 0)",
  WebkitMaskClip: "content-box, border-box",
  WebkitMaskComposite: "xor",
};

/** White light with a gold trailing edge — jewellery-showcase glint. */
const GLINT_GRADIENT: CSSProperties = {
  background:
    "linear-gradient(to right, transparent, rgba(255, 255, 255, 0.9) 42%, var(--glitz-gold) 58%, transparent)",
};

/**
 * Frosted-glass "display case" frame for image tiles: a 1px outer border, a
 * softly blurred 3px glass band, and an inner gold hairline — plus a skewed
 * white-gold glint that sweeps across once on hover, like light moving over
 * a showcase.
 *
 * Layout-neutral by design: every layer is an absolutely positioned overlay,
 * so wrapping a tile never shifts masonry columns. The glint is gated to
 * hover-capable pointers via `[@media(hover:hover)]`, so touch taps never
 * trigger it, and reduced-motion visitors get the static frame only. The
 * wrapper carries `group`, so it works standalone and inside an existing
 * `group` tile alike (the sweep follows the nearest hovered `.group`).
 */
export function GlintFrame({ children, className }: GlintFrameProps) {
  const reduced = useSafeReducedMotion();

  return (
    <div className={cn("group relative", className)}>
      {children}

      {/* Frosted glass band between the case edge and the hairline. The blur
          and tint only apply where the two-layer mask is supported, so an
          unsupported browser degrades to the plain borders instead of
          frosting the whole photo. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[var(--v4-radius-lg)] supports-[mask-composite:exclude]:bg-white/5"
        style={FRAME_BAND_MASK}
      />

      {/* Outer frosted case border. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[var(--v4-radius-lg)] border border-white/15"
      />

      {/* Inner 1px gold hairline, inset like a display-case bezel. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[3px] rounded-[calc(var(--v4-radius-lg)-3px)] border border-[var(--glitz-gold)]/25"
      />

      {/* Hover glint — transform-only sweep, no loop, desktop pointers only. */}
      {!reduced && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[var(--v4-radius-lg)] motion-reduce:hidden"
        >
          <span
            className="absolute inset-y-0 left-0 w-[30%] -translate-x-[120%] -skew-x-12 opacity-[0.22] transition-transform duration-[1100ms] ease-out [@media(hover:hover)]:group-hover:translate-x-[220%]"
            style={GLINT_GRADIENT}
          />
        </span>
      )}
    </div>
  );
}
