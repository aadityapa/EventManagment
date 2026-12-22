"use client";

import { motion } from "framer-motion";
import { GoldParticles } from "@/components/effects/gold-particles";
import { stitchTransition, stitchVariants } from "@/lib/stitch/motion";
import { cn } from "@/lib/utils";

/**
 * Transform-only entrances: the server HTML (and the resting state if JS never
 * runs) is fully legible — no opacity:0 or blur on the page title, subtitle or
 * actions. Only the gentle rise remains.
 */
const titleRise = {
  hidden: { y: 24 },
  visible: { y: 0 },
};

const copyRise = {
  hidden: { y: 16 },
  visible: { y: 0 },
};

interface PageHeroProps {
  title: string;
  subtitle?: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHero({ title, subtitle, className, children }: PageHeroProps) {
  return (
    <section
      className={cn(
        // theme-aware background — was hardcoded bg-black, which broke day mode on legal pages
        "lux-inner-hero relative overflow-hidden border-b border-primary/10 bg-[var(--lux-bg,#050816)] py-14 sm:py-20 md:py-28",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(216,178,106,0.18),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--lux-bg,#050816)]/40 to-[var(--lux-bg,#050816)]" />
      <div className="lux-inner-hero__aura" aria-hidden />
      <GoldParticles className="pointer-events-none absolute inset-0 opacity-60" />

      <div className="container-page relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div
            variants={stitchVariants.lineGrow}
            transition={{ ...stitchTransition, duration: 1 }}
            className="mx-auto mb-6 h-px w-24 origin-center bg-gradient-to-r from-transparent via-primary to-transparent"
          />
          <motion.h1
            variants={titleRise}
            transition={stitchTransition}
            className="lux-inner-hero__title"
          >
            <span>{title}</span>
          </motion.h1>
          {subtitle && (
            <motion.p
              variants={copyRise}
              transition={{ ...stitchTransition, delay: 0.1 }}
              className="mt-4 text-lg text-secondary md:text-xl"
            >
              {subtitle}
            </motion.p>
          )}
          {children && (
            <motion.div variants={copyRise} transition={{ ...stitchTransition, delay: 0.2 }}>
              {children}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
