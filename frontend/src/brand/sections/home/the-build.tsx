import { DecodeText } from "@/lib/motion";
import { Pavilion } from "@/components/three/pavilion";

/**
 * "The Build" — signature centerpiece section. On capable desktops a golden
 * pavilion assembles itself from floating pieces as the visitor scrolls past
 * (see src/components/three/pavilion-canvas.tsx); phones and reduced-motion
 * visitors get a framed mandap photograph instead.
 *
 * Server component: the label, heading and copy are in the initial HTML. The
 * stage has a fixed height at every breakpoint, so neither the fallback nor
 * the late-mounting canvas ever shifts layout.
 */
export function HomeTheBuild() {
  return (
    <section id="the-build" className="lux-section" aria-labelledby="the-build-heading">
      <div className="brand-container">
        <div className="flex flex-col items-start gap-3 text-left">
          {/* The id stays on the outer span: DecodeText's sr-only node keeps
              aria-labelledby resolving to the real, stable text. */}
          <span className="lux-label" id="the-build-heading"><DecodeText text="The Build" /></span>
          <h2 className="lux-heading">Assembled Piece by Piece</h2>
          <p className="lux-prose max-w-2xl">
            Structure, stage and décor are planned as separate pieces and brought
            together as one build — on paper first, then on site.
          </p>
        </div>

        {/* Fixed-height stage: ~68vh on desktop reserves the canvas's room
            before it mounts, so the 3D scene never moves the page. */}
        <div className="relative mt-10 h-[24rem] sm:h-[28rem] lg:h-[68vh] lg:min-h-[34rem]">
          <Pavilion />
        </div>
      </div>
    </section>
  );
}
