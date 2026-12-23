"use client";

import { useEffect, useRef, useState, type ReactElement } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useScroll, type MotionValue } from "framer-motion";
import * as THREE from "three";
import { useSafeReducedMotion } from "@/lib/motion";

/* ------------------------------------------------------------------------- */
/* Scroll-assembled golden pavilion — igloo.inc's ice-block assembly, in      */
/* gold. Every piece is a three.js primitive with a final transform and an    */
/* exploded start; section scroll progress flies them home one after another, */
/* then a slow turntable presents the finished build. All per-frame motion    */
/* runs through refs in useFrame: zero React re-renders while scrolling.     */
/* ------------------------------------------------------------------------- */

/** Section progress where the first piece starts moving. */
const ASSEMBLY_START = 0.15;
/** Section progress where the last piece has landed. */
const ASSEMBLY_END = 0.75;
/** Share of the assembly window each piece uses — the rest staggers starts. */
const PIECE_SPAN = 0.45;
/** Presentation turntable once the build settles, rad/s. */
const TURNTABLE_SPEED = 0.1;
/** 1/s — exponential smoothing so fast scrolling stays silky. */
const PROGRESS_DAMPING = 5;

type Geo =
  | { kind: "box"; args: [number, number, number] }
  | { kind: "cylinder"; args: [number, number, number, number] }
  | { kind: "sphere"; args: [number, number, number] | [number, number, number, number, number, number, number] }
  | { kind: "cone"; args: [number, number, number] }
  | { kind: "torus"; args: [number, number, number, number] };

/** Gold family only — jewellery tones, never flat yellow. */
const TONES = {
  gold: { color: "#d4af37", metalness: 0.75, roughness: 0.3 },
  bright: { color: "#e9cf7a", metalness: 0.8, roughness: 0.24 },
  deep: { color: "#a8822c", metalness: 0.72, roughness: 0.36 },
} as const;

type Tone = keyof typeof TONES;

type PieceDef = {
  key: string;
  geo: Geo;
  tone: Tone;
  /** Faceted shading — reads as fluting on the pillar shafts. */
  flat?: boolean;
  /** Render both faces (the open dome shell). */
  double?: boolean;
  /** Assembled position within the pavilion group. */
  final: [number, number, number];
  /** Assembled rotation. */
  finalRot?: [number, number, number];
  /** Offset from `final` where the piece floats before assembly (2–5 units). */
  drift: [number, number, number];
  /** Extra rotation while floating, unwinding to zero as the piece lands. */
  spin: [number, number, number];
};

/* Assembly order = array order: plinth, pillars, capitals, beams, canopy,
   finial, then the hanging centerpiece — the build rises from the ground. */
const PIECE_DEFS: PieceDef[] = [
  // Stepped plinth
  { key: "step-1", geo: { kind: "box", args: [4.4, 0.22, 4.4] }, tone: "deep", final: [0, -1.55, 0], drift: [0, -2.6, 0], spin: [0, 0.25, 0] },
  { key: "step-2", geo: { kind: "box", args: [3.8, 0.2, 3.8] }, tone: "gold", final: [0, -1.34, 0], drift: [-3.4, -1.4, 1.0], spin: [0.25, -0.3, 0] },
  { key: "step-3", geo: { kind: "box", args: [3.2, 0.18, 3.2] }, tone: "deep", final: [0, -1.15, 0], drift: [3.4, -1.1, -0.9], spin: [-0.2, 0.35, 0.1] },
  // Fluted pillar shafts
  { key: "pillar-fl", geo: { kind: "cylinder", args: [0.11, 0.13, 2.1, 12] }, tone: "gold", flat: true, final: [-1.25, -0.01, 1.25], drift: [-3.0, 0.6, 2.4], spin: [0.3, 0, 0.45] },
  { key: "pillar-fr", geo: { kind: "cylinder", args: [0.11, 0.13, 2.1, 12] }, tone: "gold", flat: true, final: [1.25, -0.01, 1.25], drift: [3.1, 1.0, 2.2], spin: [-0.25, 0, -0.4] },
  { key: "pillar-br", geo: { kind: "cylinder", args: [0.11, 0.13, 2.1, 12] }, tone: "gold", flat: true, final: [1.25, -0.01, -1.25], drift: [2.8, 0.4, -2.8], spin: [0.35, 0, 0.3] },
  { key: "pillar-bl", geo: { kind: "cylinder", args: [0.11, 0.13, 2.1, 12] }, tone: "gold", flat: true, final: [-1.25, -0.01, -1.25], drift: [-2.9, 0.8, -2.5], spin: [-0.3, 0, -0.35] },
  // Capitals
  { key: "capital-fl", geo: { kind: "cylinder", args: [0.2, 0.13, 0.16, 12] }, tone: "bright", final: [-1.25, 1.12, 1.25], drift: [-2.2, 2.4, 1.8], spin: [0.5, 0.3, 0] },
  { key: "capital-fr", geo: { kind: "cylinder", args: [0.2, 0.13, 0.16, 12] }, tone: "bright", final: [1.25, 1.12, 1.25], drift: [2.3, 2.6, 1.6], spin: [-0.4, -0.3, 0.2] },
  { key: "capital-br", geo: { kind: "cylinder", args: [0.2, 0.13, 0.16, 12] }, tone: "bright", final: [1.25, 1.12, -1.25], drift: [2.1, 2.2, -2.0], spin: [0.3, 0.4, -0.2] },
  { key: "capital-bl", geo: { kind: "cylinder", args: [0.2, 0.13, 0.16, 12] }, tone: "bright", final: [-1.25, 1.12, -1.25], drift: [-2.4, 2.5, -1.7], spin: [-0.5, 0.2, 0.3] },
  // Crossbeams
  { key: "beam-front", geo: { kind: "box", args: [2.9, 0.12, 0.18] }, tone: "gold", final: [0, 1.28, 1.25], drift: [0, 2.8, 3.0], spin: [0.6, 0, 0.2] },
  { key: "beam-back", geo: { kind: "box", args: [2.9, 0.12, 0.18] }, tone: "gold", final: [0, 1.28, -1.25], drift: [0, 3.0, -3.1], spin: [-0.55, 0, -0.2] },
  { key: "beam-right", geo: { kind: "box", args: [0.18, 0.12, 2.9] }, tone: "gold", final: [1.25, 1.28, 0], drift: [3.4, 2.4, 0], spin: [0.2, 0, 0.6] },
  { key: "beam-left", geo: { kind: "box", args: [0.18, 0.12, 2.9] }, tone: "gold", final: [-1.25, 1.28, 0], drift: [-3.5, 2.6, 0], spin: [-0.2, 0, -0.5] },
  // Canopy — rim ring, then the shallow dome
  { key: "canopy-rim", geo: { kind: "torus", args: [1.68, 0.07, 10, 48] }, tone: "bright", final: [0, 1.34, 0], finalRot: [Math.PI / 2, 0, 0], drift: [0, 3.4, 1.2], spin: [0.4, 0, 0.3] },
  { key: "canopy-dome", geo: { kind: "sphere", args: [1.9, 28, 14, 0, Math.PI * 2, 0, 1.1] }, tone: "gold", double: true, final: [0, 0.47, 0], drift: [0, 3.8, 0], spin: [0, 0.6, 0.15] },
  // Finial
  { key: "finial-orb", geo: { kind: "sphere", args: [0.14, 16, 12] }, tone: "bright", final: [0, 2.47, 0], drift: [1.4, 3.6, 0.6], spin: [0, 0.5, 0] },
  { key: "finial-spire", geo: { kind: "cone", args: [0.11, 0.34, 10] }, tone: "bright", final: [0, 2.72, 0], drift: [-1.2, 4.2, -0.5], spin: [0, 0, 0.8] },
  // Hanging centerpiece
  { key: "drop-stem", geo: { kind: "cylinder", args: [0.02, 0.02, 1.0, 8] }, tone: "deep", final: [0, 1.6, 0], drift: [0.8, 2.2, -1.6], spin: [0.7, 0, 0.3] },
  { key: "drop-ring", geo: { kind: "torus", args: [0.3, 0.05, 10, 36] }, tone: "bright", final: [0, 1.05, 0], finalRot: [Math.PI / 2, 0, 0], drift: [-1.8, 0.4, 2.6], spin: [1.0, 0.3, 0] },
  { key: "drop-orb", geo: { kind: "sphere", args: [0.16, 16, 12] }, tone: "bright", final: [0, 0.82, 0], drift: [1.9, -0.8, 2.3], spin: [0, 0.6, 0.4] },
];

const ZERO_ROT: [number, number, number] = [0, 0, 0];

/* Precomputed vectors — nothing is allocated inside useFrame. */
const PIECES = PIECE_DEFS.map((d) => ({
  ...d,
  finalRot: d.finalRot ?? ZERO_ROT,
  startPos: [d.final[0] + d.drift[0], d.final[1] + d.drift[1], d.final[2] + d.drift[2]] as [number, number, number],
  finalVec: new THREE.Vector3(d.final[0], d.final[1], d.final[2]),
  startVec: new THREE.Vector3(d.final[0] + d.drift[0], d.final[1] + d.drift[1], d.final[2] + d.drift[2]),
}));

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function geoElement(geo: Geo): ReactElement {
  switch (geo.kind) {
    case "box":
      return <boxGeometry args={geo.args} />;
    case "cylinder":
      return <cylinderGeometry args={geo.args} />;
    case "sphere":
      return <sphereGeometry args={geo.args} />;
    case "cone":
      return <coneGeometry args={geo.args} />;
    case "torus":
      return <torusGeometry args={geo.args} />;
  }
}

/**
 * The pavilion itself. Reads the section's scroll progress each frame,
 * damps it, and poses every piece between its exploded start and its
 * assembled home with a per-piece stagger and cubic ease-out. Reduced
 * motion snaps the build to its finished state and parks the turntable.
 */
function PavilionAssembly({ progress }: { progress: MotionValue<number> }) {
  const group = useRef<THREE.Group>(null);
  const meshRefs = useRef<Array<THREE.Mesh | null>>([]);
  const smoothed = useRef(0);
  const reduced = useSafeReducedMotion();

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;

    // Clamp delta so a background-tab pause can never produce a huge jump.
    const dt = Math.min(delta, 0.1);
    const target = clamp01((progress.get() - ASSEMBLY_START) / (ASSEMBLY_END - ASSEMBLY_START));
    if (reduced) {
      smoothed.current = 1;
    } else {
      smoothed.current += (target - smoothed.current) * (1 - Math.exp(-dt * PROGRESS_DAMPING));
    }
    const t = smoothed.current;

    const n = PIECES.length;
    for (let i = 0; i < n; i++) {
      const mesh = meshRefs.current[i];
      if (!mesh) continue;
      const p = PIECES[i];
      const windowStart = (i / Math.max(n - 1, 1)) * (1 - PIECE_SPAN);
      const local = clamp01((t - windowStart) / PIECE_SPAN);
      const e = 1 - (1 - local) ** 3; // cubic ease-out per piece
      mesh.position.lerpVectors(p.startVec, p.finalVec, e);
      const back = 1 - e;
      mesh.rotation.set(
        p.finalRot[0] + p.spin[0] * back,
        p.finalRot[1] + p.spin[1] * back,
        p.finalRot[2] + p.spin[2] * back
      );
    }

    // Jewellery-display turntable, easing in only once the build has settled.
    const settled = clamp01((t - 0.85) / 0.15);
    if (!reduced && settled > 0) {
      g.rotation.y += dt * TURNTABLE_SPEED * settled;
    }
  });

  return (
    <group ref={group} position={[0, -0.5, 0]}>
      {PIECES.map((p, i) => (
        <mesh
          key={p.key}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
          position={p.startPos}
          rotation={p.spin}
        >
          {geoElement(p.geo)}
          <meshStandardMaterial
            color={TONES[p.tone].color}
            metalness={TONES[p.tone].metalness}
            roughness={TONES[p.tone].roughness}
            flatShading={p.flat ?? false}
            side={p.double ? THREE.DoubleSide : THREE.FrontSide}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Transparent-background canvas filling its stage. Section progress comes
 * from framer's useScroll on the wrapper (Lenis emits native window scroll,
 * so the measurement is live) with the classic ["start end", "end start"]
 * window — the build assembles across the middle of the journey past it.
 * Lighting matches logo-coin-canvas: warm gold key, faint purple rim.
 */
export function PavilionCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Render only while the stage is near the viewport: a second always-on
  // WebGL loop (beside the hero coin) would burn GPU/battery while invisible.
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "25%" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.5, 8.4], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        frameloop={active ? "always" : "never"}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[3, 4, 5]} intensity={1.9} color="#ffe8bf" />
        <directionalLight position={[-4, -1, 3]} intensity={0.7} color="#b47cff" />
        <PavilionAssembly progress={scrollYProgress} />
      </Canvas>
    </div>
  );
}
