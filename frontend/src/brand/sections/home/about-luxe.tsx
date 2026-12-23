"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Palette, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BrandImage } from "@/brand/primitives/brand-image";
import { DecodeText } from "@/lib/motion";
import { BRAND_IMAGES, imageAlt } from "@/brand/data/imagery";

type Feature = { icon: LucideIcon; title: string; description: string };

/* Capability and process only — no track-record or client claims. */
const FEATURES: Feature[] = [
  { icon: UserCheck, title: "One Event Director", description: "A single accountable lead from brief to wrap." },
  { icon: Sparkles, title: "In-House Production", description: "The people who draw your plan are the people who build it." },
  { icon: Palette, title: "Design-Led Planning", description: "Concepts and mood boards shaped around your brief." },
  { icon: ShieldCheck, title: "Three Languages", description: "Consultations in English, Hindi and Marathi." },
];

const fade = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function HomeAboutLuxe() {
  return (
    <section id="about" className="lux-section" aria-labelledby="about-heading">
      <div className="brand-container lux-about">
        <motion.div
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="lux-about__media"
        >
          <div className="lux-about__image">
            <BrandImage
              src={BRAND_IMAGES.weddings[0]}
              alt={imageAlt(BRAND_IMAGES.weddings[0])}
              fill
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
            />
          </div>
          <div className="lux-about__badge" aria-hidden>
            <span className="lux-about__badge-value">Est. 2026</span>
            <span className="lux-about__badge-label">Incorporated in India</span>
          </div>
        </motion.div>

        <motion.div
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="lux-about__body"
        >
          <span className="lux-label"><DecodeText text="About the House" /></span>
          <h2 id="about-heading" className="lux-heading">
            Design, Production and the Day Itself,{" "}
            <span className="lux-accent-purple">Under One Roof.</span>
          </h2>
          <p className="lux-prose">
            Nexyyra Events plans, designs and produces weddings, corporate events and private
            celebrations — coordinating from Pune and planning across India and abroad.
          </p>

          <div className="lux-about__features">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="lux-about__feature">
                  <span className="lux-about__feature-icon" aria-hidden>
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="lux-about__feature-title">{f.title}</h3>
                    <p className="lux-about__feature-copy">{f.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <Link href="/about" className="luxury-button luxury-button--purple tap-target mt-9">
            Meet the Team
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
