"use client";

import { motion } from "framer-motion";
import { ClipboardList, Handshake, ShieldCheck, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* True commitment figures only — policies the business sets and keeps.
   Never statistics: no event counts, client counts, years or ratings. */

type Pillar = { icon: LucideIcon; value: string; label: string };

const PILLARS: Pillar[] = [
  { icon: ClipboardList, value: "12", label: "Services, One House" },
  { icon: Sparkles, value: "48-Hr", label: "Itemised Proposal" },
  { icon: Handshake, value: "1", label: "Event Director Per Event" },
  { icon: ShieldCheck, value: "30%", label: "Secures Your Date" },
];

export function HomeCounters() {
  return (
    <section className="lux-section lux-section--tight" aria-label="Commitments Nexyyra Events keeps">
      <div className="brand-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lux-card lux-counters"
        >
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.label} className="lux-counter">
                <span className="lux-counter__icon" aria-hidden>
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="lux-counter__value">{p.value}</p>
                  <p className="lux-counter__label">{p.label}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
