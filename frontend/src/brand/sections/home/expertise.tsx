"use client";

import { motion } from "framer-motion";
import { CalendarDays, Gem, Landmark, Lightbulb, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { TiltCard } from "@/components/effects/tilt-card";
import { DecodeText } from "@/lib/motion";

type Expertise = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const EXPERTISE: Expertise[] = [
  { icon: Gem, title: "Wedding Planning", description: "Ceremonies planned ritual by ritual, with one run-of-show." },
  { icon: Landmark, title: "Destination Weddings", description: "Palace, beach and hill-station weddings, travel included." },
  { icon: CalendarDays, title: "Corporate Events", description: "Galas, conferences and launches, scripted cue by cue." },
  { icon: Lightbulb, title: "Event Production", description: "Lighting, sound and staging, designed and built in-house." },
  { icon: Users, title: "Guest Hospitality", description: "Arrivals, seating and guest care, handled desk by desk." },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay: i * 0.07 },
  }),
};

export function HomeExpertise() {
  return (
    <section id="expertise" className="lux-section" aria-labelledby="expertise-heading">
      <div className="brand-container">
        <div className="lux-section__head flex-col items-center gap-4">
          <span className="lux-label"><DecodeText text="What We Do" /></span>
          <h2 id="expertise-heading" className="lux-heading">Twelve Services, One House</h2>
        </div>

        <div className="lux-expertise-grid">
          {EXPERTISE.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                custom={i}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="h-full"
              >
                <TiltCard className="lux-card lux-expertise-card h-full">
                  <span className="lux-expertise-card__icon" aria-hidden>
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <h3 className="lux-expertise-card__title">
                    {item.title}
                  </h3>
                  <p className="lux-expertise-card__copy">{item.description}</p>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
