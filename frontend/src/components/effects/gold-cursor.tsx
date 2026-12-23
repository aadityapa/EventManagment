"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";

/**
 * Elements the ring responds to. Matched once per pointerover via closest()
 * event delegation — no per-element listeners.
 */
const INTERACTIVE_SELECTOR =
  "a, button, [role=\"button\"], input, textarea, select, label, [data-cursor]";

const DOT_SIZE = 6;
const RING_SIZE = 28;
/** Ring grows to ~44px over interactive elements — transform only. */
const RING_HOVER_SCALE = 44 / RING_SIZE;
const RING_BASE_OPACITY = 0.75;

/** Tight spring for the dot — follows with just a touch of lag. */
const DOT_SPRING = { stiffness: 400, damping: 40, mass: 0.5 } as const;
/** Softer spring so the ring trails the dot like a satellite. */
const RING_SPRING = { stiffness: 180, damping: 26, mass: 0.8 } as const;
const FADE_SPRING = { stiffness: 260, damping: 30 } as const;
const SCALE_SPRING = { stiffness: 320, damping: 28 } as const;

/**
 * Gold cursor companion — a small glowing gold dot trailing the pointer with
 * a thin gold ring drifting softly behind it; the ring blooms and brightens
 * over anything clickable. Inspired by igloo.inc's crosshair cursor, kept
 * jewellery rather than technical.
 *
 * The native cursor is never hidden: this is a companion, so accessibility
 * and OS cursor affordances stay intact. Desktop only (fine pointers),
 * removed entirely for reduced-motion visitors, SSR-safe (renders null until
 * mounted). All movement lives in motion values — pointer events cause zero
 * React re-renders.
 */
export function GoldCursor() {
  const reduced = useSafeReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  // Raw pointer position; both layers derive their own spring from it.
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);

  const dotX = useSpring(pointerX, DOT_SPRING);
  const dotY = useSpring(pointerY, DOT_SPRING);
  const ringX = useSpring(pointerX, RING_SPRING);
  const ringY = useSpring(pointerY, RING_SPRING);

  // Start hidden: the companion only appears once the pointer actually moves.
  const dotOpacity = useSpring(0, FADE_SPRING);
  const ringOpacity = useSpring(0, FADE_SPRING);
  const ringScale = useSpring(1, SCALE_SPRING);

  const active = finePointer && !reduced;

  // Fine-pointer gate — false on the server and during hydration, then live.
  useEffect(() => {
    const mql = window.matchMedia("(pointer: fine)");
    const update = () => setFinePointer(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!active) return;

    // Interaction state lives in closure variables and writes straight to
    // motion values — never through setState, so pointermove re-renders nothing.
    let visible = false;
    let hovering = false;

    const apply = () => {
      dotOpacity.set(visible ? 1 : 0);
      ringOpacity.set(visible ? (hovering ? 1 : RING_BASE_OPACITY) : 0);
      ringScale.set(hovering ? RING_HOVER_SCALE : 1);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      if (!visible) {
        visible = true;
        apply();
      }
    };

    const onPointerOver = (event: PointerEvent) => {
      const target = event.target;
      const next = target instanceof Element && target.closest(INTERACTIVE_SELECTOR) !== null;
      if (next !== hovering) {
        hovering = next;
        apply();
      }
    };

    const onPointerOut = (event: PointerEvent) => {
      // relatedTarget === null means the pointer left the document entirely.
      if (event.relatedTarget === null && hovering) {
        hovering = false;
        apply();
      }
    };

    const onPointerLeave = () => {
      visible = false;
      hovering = false;
      apply();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("pointerleave", onPointerLeave);
      // If reduced motion flips on mid-session the component unmounts;
      // snap the shared springs back so a remount never starts mid-fade.
      dotOpacity.jump(0);
      ringOpacity.jump(0);
      ringScale.jump(1);
    };
  }, [active, pointerX, pointerY, dotOpacity, ringOpacity, ringScale]);

  if (!active) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{ mixBlendMode: "normal" }}
    >
      {/* Trailing ring — blooms over interactive elements */}
      <motion.div
        className="absolute left-0 top-0 rounded-full border border-[var(--glitz-gold)]/50"
        style={{
          width: RING_SIZE,
          height: RING_SIZE,
          marginLeft: -RING_SIZE / 2,
          marginTop: -RING_SIZE / 2,
          x: ringX,
          y: ringY,
          scale: ringScale,
          opacity: ringOpacity,
        }}
      />
      {/* Gold dot — tight follower with a soft glow */}
      <motion.div
        className="absolute left-0 top-0 rounded-full bg-[var(--glitz-gold)] shadow-[0_0_10px_var(--glitz-gold)]"
        style={{
          width: DOT_SIZE,
          height: DOT_SIZE,
          marginLeft: -DOT_SIZE / 2,
          marginTop: -DOT_SIZE / 2,
          x: dotX,
          y: dotY,
          opacity: dotOpacity,
        }}
      />
    </div>
  );
}
