"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useSafeReducedMotion } from "@/lib/motion";

// PNG texture — SVG textures decode unreliably across GPUs/browsers
const LOGO_SRC = "/brand/android-chrome-512.png";

/* ------------------------------------------------------------------------- */
/* Scroll reactivity — module-level mutable tracker, written by a passive     */
/* window scroll listener (Lenis emits native window scroll) and read inside  */
/* useFrame through refs only: zero React re-renders per frame.               */
/* ------------------------------------------------------------------------- */

const SPIN_BASE = 0.5; // jewellery-display rotation, rad/s
const SPIN_GAIN = 0.0012; // extra rad/s per px/s of scroll velocity
const SPIN_MAX = 2.2; // cap on scroll-driven extra spin, rad/s
const VELOCITY_DAMPING = 3; // 1/s — exponential ease back to rest
const KEY_LIGHT_BASE = 1.9;
const KEY_LIGHT_MAX = 2.6;
const GLINT_GAIN = 0.0009; // glint saturation per px/s of velocity
const TILT_MAX = 0.08; // parallax lean across the first viewport, rad

const scrollTracker = {
  /** Damped scroll velocity in px/s, signed (+ scrolls down). */
  velocity: 0,
  /** Latest window.scrollY. */
  scrollY: 0,
  /** Frame-clock time (seconds) of the last damping step. */
  lastSampleT: 0,
};

/**
 * Advance the exponential velocity decay to `now` and return the tracker.
 * Every useFrame callback in one frame shares the same `elapsedTime`, so the
 * decay runs exactly once per frame however many scene nodes read it.
 */
function sampleScroll(now: number) {
  const dt = now - scrollTracker.lastSampleT;
  if (dt < 0) {
    // A remounted Canvas restarts its clock at 0 while the module-level
    // tracker keeps the old timestamp — re-align instead of freezing decay.
    scrollTracker.lastSampleT = now;
  } else if (dt > 0) {
    scrollTracker.velocity *= Math.exp(-dt * VELOCITY_DAMPING);
    scrollTracker.lastSampleT = now;
  }
  return scrollTracker;
}

/** Feed the tracker from native window scroll. Inert for reduced motion. */
function useScrollTracker(disabled: boolean) {
  useEffect(() => {
    if (disabled) return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    scrollTracker.scrollY = lastY;
    scrollTracker.lastSampleT = 0;

    const onScroll = () => {
      const now = performance.now();
      const y = window.scrollY;
      const dt = (now - lastT) / 1000;
      // Blend the instantaneous velocity in; skip stale gaps so a pause
      // between scrolls can never register as a huge spike.
      if (dt > 0 && dt < 0.4) {
        const instant = (y - lastY) / dt;
        scrollTracker.velocity = THREE.MathUtils.lerp(scrollTracker.velocity, instant, 0.4);
      }
      lastY = y;
      lastT = now;
      scrollTracker.scrollY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      scrollTracker.velocity = 0;
      scrollTracker.lastSampleT = 0;
    };
  }, [disabled]);
}

/**
 * Warm key light. Scroll velocity lerps its intensity between the resting
 * 1.9 and 2.6 — a subtle gold flash across the coin while the page moves.
 */
function KeyLight() {
  const light = useRef<THREE.DirectionalLight>(null);
  const reduced = useSafeReducedMotion();

  useFrame((state, delta) => {
    const l = light.current;
    if (!l) return;
    if (reduced) {
      l.intensity = KEY_LIGHT_BASE;
      return;
    }
    const { velocity } = sampleScroll(state.clock.elapsedTime);
    const glint = Math.min(Math.abs(velocity) * GLINT_GAIN, 1);
    const target = KEY_LIGHT_BASE + glint * (KEY_LIGHT_MAX - KEY_LIGHT_BASE);
    l.intensity = THREE.MathUtils.lerp(l.intensity, target, 1 - Math.exp(-delta * 6));
  });

  return (
    <directionalLight ref={light} position={[3, 2, 4]} intensity={KEY_LIGHT_BASE} color="#ffe8bf" />
  );
}

/**
 * Real 3D brand coin — navy disc, metallic gold rim, logo on both faces.
 * Slow jewelry-display rotation with a gentle breathing tilt; scrolling adds
 * directional spin and a slight lean, both easing back to rest when it stops.
 */
function CoinMesh() {
  const group = useRef<THREE.Group>(null);
  const reduced = useSafeReducedMotion();
  const loaded = useLoader(THREE.TextureLoader, LOGO_SRC);
  const texture = useMemo(() => {
    const next = loaded.clone();
    next.colorSpace = THREE.SRGBColorSpace;
    next.anisotropy = 4;
    next.needsUpdate = true;
    return next;
  }, [loaded]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    // Pronounced breathing tilt so the coin's thickness reads clearly
    g.rotation.x = 0.16 + Math.sin(state.clock.elapsedTime * 0.45) * 0.12;

    if (reduced) {
      g.rotation.y += delta * SPIN_BASE;
      g.rotation.z = 0;
      return;
    }

    const { velocity, scrollY } = sampleScroll(state.clock.elapsedTime);

    // Scroll velocity adds signed spin on top of the base rotation, so the
    // coin visibly speeds up with the scroll direction and eases back.
    const extraSpin = THREE.MathUtils.clamp(velocity * SPIN_GAIN, -SPIN_MAX, SPIN_MAX);
    g.rotation.y += delta * (SPIN_BASE + extraSpin);

    // Parallax lean: up to TILT_MAX rad across the first viewport height.
    const viewport = window.innerHeight || 1;
    const progress = THREE.MathUtils.clamp(scrollY / viewport, 0, 1);
    const targetZ = -progress * TILT_MAX;
    g.rotation.z += (targetZ - g.rotation.z) * (1 - Math.exp(-delta * 5));
  });

  return (
    <group ref={group}>
      {/* Floating logo — fully transparent background, artwork only.
          Standard material lets the gold key light glint across it as it turns. */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[2.6, 2.55]} />
        <meshStandardMaterial
          map={texture}
          transparent
          metalness={0.35}
          roughness={0.45}
          toneMapped={false}
        />
      </mesh>

      {/* Mirrored back so the logo reads correctly from both sides */}
      <mesh position={[0, 0, -0.02]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[2.6, 2.55]} />
        <meshStandardMaterial
          map={texture}
          transparent
          metalness={0.35}
          roughness={0.45}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export function LogoCoinCanvas() {
  const reduced = useSafeReducedMotion();
  useScrollTracker(reduced);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 4.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.85} />
      <KeyLight />
      <directionalLight position={[-3, -1, 2]} intensity={0.7} color="#b47cff" />
      <Suspense fallback={null}>
        <CoinMesh />
      </Suspense>
      <Sparkles count={24} scale={5} size={2.2} speed={0.3} color="#f4d08d" opacity={0.7} />
    </Canvas>
  );
}
