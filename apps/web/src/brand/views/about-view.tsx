"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Eye, Target, Gem, Crown, ShieldCheck, Globe, Sparkles } from "lucide-react";
import { BrandImage } from "@/brand/primitives/brand-image";
import { BrandButton } from "@/brand/primitives/brand-button";
import { GlassPanel } from "@/brand/primitives/glass-panel";
import { MagneticButton } from "@/components/effects/magnetic-button";
import { BRAND_IMAGES, imageAlt } from "@/brand/data/imagery";
import { BRAND_REPLY_HOURS, BRAND_REPLY_HOURS_SHORT } from "@/brand/data/reply-hours";
import { companyProfile } from "@/data/cms";
import { TEAM_MEMBERS } from "@/data/team";
import { TeamSection } from "@/brand/sections/about/team-section";
import { ScrollReveal, Parallax, staggerParent, staggerItem } from "@/lib/motion";
import { useGsapContext, gsap } from "@/lib/gsap/use-gsap";
import { analytics } from "@/lib/analytics";
import { getWhatsAppUrl } from "@/lib/utils";

const MANIFESTO =
  "We believe a celebration should feel easy for the people at its heart — so every detail is planned in writing, priced in the open and led by one person.";

/* Names come from the team data, so the story and the team cards never disagree. */
const FOUNDER = TEAM_MEMBERS.find((m) => m.badge === "Founder");
const CO_FOUNDERS = TEAM_MEMBERS.filter((m) => m.badge === "Co-founder").map((m) => m.name);

function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

const FOUNDING_LINE = FOUNDER
  ? `${FOUNDER.name} founded Nexyyra Events${CO_FOUNDERS.length ? ` with co-founders ${joinNames(CO_FOUNDERS)}` : ""}, on a simple idea: the people hosting a celebration should be free to enjoy it.`
  : "Nexyyra Events was founded on a simple idea: the people hosting a celebration should be free to enjoy it.";

const FOUNDER_STORY = `${FOUNDING_LINE} Today the team plans and produces weddings, corporate events and destination celebrations for families and companies across India and abroad.`;

/* Process commitments only: no scale, track-record or "in-house" claims. */
const TRUST_PILLARS = [
  { icon: Crown, title: "One Event Director", copy: "A single accountable lead runs your event, from the first call to the final wrap." },
  { icon: ShieldCheck, title: "No Hidden Fees", copy: "An itemised proposal within 48 hours of your consultation, every line priced." },
  { icon: Globe, title: "Across India & Abroad", copy: "Pune, Mumbai, Delhi, Goa, Udaipur and cities across India — and overseas too." },
  { icon: Sparkles, title: "Same-Day Reply", copy: BRAND_REPLY_HOURS },
] as const;

export function AboutView() {
  const timelineRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGsapContext(timelineRef, () => {
    if (reducedMotion) return;
    const section = timelineRef.current;
    if (!section) return;

    const items = section.querySelectorAll("[data-milestone]");
    const track = section.querySelector("[data-timeline-track]");

    if (track) {
      gsap.fromTo(
        track,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 60%",
            end: "bottom 40%",
            scrub: 1,
          },
        }
      );
    }

    items.forEach((item, i) => {
      gsap.from(item, {
        x: i % 2 === 0 ? -48 : 48,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 82%",
          once: true,
        },
      });

      gsap.to(item.querySelector("[data-year-pin]"), {
        scale: 1.12,
        borderColor: "rgba(216, 178, 106, 0.9)",
        duration: 0.35,
        scrollTrigger: {
          trigger: item,
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }, [reducedMotion]);

  return (
    <div className="brand-root">
      {/* Hero */}
      <section className="relative flex min-h-[72svh] items-end overflow-hidden">
        <BrandImage
          src={BRAND_IMAGES.about}
          alt={imageAlt(BRAND_IMAGES.about)}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/45 to-black/25" />
        <div className="brand-container relative w-full pb-16 pt-32 sm:pb-20">
          <GlassPanel textSafe className="max-w-2xl px-8 py-10 sm:px-10">
            <span className="v4-kicker mb-4">Who We Are</span>
            <h1 className="v4-display text-white">
              Every Celebration, <span className="v4-gold-text">Personally Led</span>
            </h1>
            <p className="v4-standfirst mt-4 text-white/80">
              Planners, designers and producers of weddings, corporate evenings and
              celebrations — across India and beyond.
            </p>
          </GlassPanel>
        </div>
      </section>

      {/* Manifesto */}
      <section className="v4-section-lg relative overflow-hidden bg-[var(--glitz-bg)]">
        <div className="brand-container">
          <ScrollReveal preset="fade">
            {/* House statement, not a quotation: no quote marks, no attribution. */}
            <div className="mx-auto max-w-4xl text-center">
              <p className="font-[family-name:var(--font-playfair)] text-2xl font-medium italic leading-snug text-[var(--text-primary)] sm:text-3xl md:text-4xl lg:text-[2.75rem] lg:leading-[1.25]">
                {MANIFESTO}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Founder story */}
      <section className="v4-section v4-dune-glow bg-[var(--glitz-surface)]">
        <div className="brand-container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ScrollReveal preset="reveal">
              <span className="v4-kicker mb-4">Where We Started</span>
              <h2 className="v4-display">
                Planning That <span className="v4-gold-text">Listens First</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal preset="reveal" delay={0.08}>
              <p className="v4-standfirst mt-6">{companyProfile.introduction}</p>
            </ScrollReveal>
            <ScrollReveal preset="reveal" delay={0.14}>
              <p className="v4-body mt-5">{FOUNDER_STORY}</p>
              <p className="v4-body mt-4">{companyProfile.story}</p>
            </ScrollReveal>
            <ScrollReveal preset="reveal" delay={0.2}>
              <MagneticButton>
                <BrandButton
                  href="/book-event"
                  className="mt-8"
                  onClick={() => analytics.ctaClick("book_consultation", "about_founder")}
                >
                  Get a Free Proposal <ArrowRight className="h-4 w-4" />
                </BrandButton>
              </MagneticButton>
            </ScrollReveal>
          </div>
          <ScrollReveal preset="fade" delay={0.1} className="lg:col-span-6">
            <Parallax distance={60} className="relative aspect-[4/5] overflow-hidden rounded-[var(--v4-radius-xl)]">
              <BrandImage src={BRAND_IMAGES.hero.palace} alt={imageAlt(BRAND_IMAGES.hero.palace)} fill sizes="50vw" />
            </Parallax>
          </ScrollReveal>
        </div>
      </section>

      {/* Vision / Mission / Philosophy */}
      <section className="v4-section bg-[var(--glitz-bg)]" aria-labelledby="vision-heading">
        <div className="brand-container">
          <ScrollReveal preset="reveal" className="mb-8 text-center md:text-left">
            <span className="v4-kicker mb-4">What Guides Us</span>
            <h2 id="vision-heading" className="v4-display">The Ideas Behind Every Plan</h2>
          </ScrollReveal>
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-6 md:grid-cols-3"
          >
            {[
              { icon: Eye, t: "Our Vision", c: companyProfile.vision },
              { icon: Target, t: "Our Mission", c: companyProfile.mission },
              { icon: Gem, t: "Our Belief", c: "Good planning is quiet: the work happens early, so the day feels easy." },
            ].map(({ icon: Icon, t, c }) => (
              <motion.div key={t} variants={staggerItem}>
                <GlassPanel className="h-full p-8 transition-transform duration-500 hover:-translate-y-1">
                  <Icon className="mb-4 h-8 w-8 text-[var(--glitz-gold)]" aria-hidden="true" />
                  <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold">{t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{c}</p>
                </GlassPanel>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>


      {/* Before the day */}
      <section className="v4-section bg-[var(--glitz-bg)]">
        <div className="brand-container">
          <ScrollReveal preset="reveal">
            <span className="v4-kicker mb-4">Before the Day</span>
            <h2 className="v4-display">Where the work happens</h2>
            <p className="v4-standfirst mt-4 max-w-xl">
              Most of an event is settled long before guests arrive — in mood boards, venue visits
              and a written running order.
            </p>
          </ScrollReveal>
          <ScrollReveal preset="fade" delay={0.1} className="mt-10">
            <div className="relative mx-auto aspect-video max-w-4xl overflow-hidden rounded-[var(--v4-radius-xl)] border border-[var(--glitz-border)]">
              <BrandImage
                src={BRAND_IMAGES.hero.corporate}
                alt={imageAlt(BRAND_IMAGES.hero.corporate)}
                fill
                sizes="80vw"
                className="opacity-85"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/25 to-transparent p-6 sm:p-10">
                <div className="max-w-xl">
                  <span className="v4-kicker mb-3 text-[var(--glitz-gold)]">How We Prepare</span>
                  <p className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-white sm:text-4xl">
                    One plan, one schedule and one director, so the day runs to time.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* The team */}
      <TeamSection />

      {/* What every client can count on */}
      <section className="v4-section v4-dune-glow bg-[var(--glitz-surface)]">
        <div className="brand-container">
          <ScrollReveal preset="reveal">
            <span className="v4-kicker mb-4">What You Can Expect</span>
            <h2 className="v4-display max-w-3xl">
              What We Promise <span className="v4-gold-text">on Every Event</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal preset="fade" delay={0.12}>
            <p className="v4-standfirst mt-5 max-w-2xl">
              What every client can count on — for an intimate dinner or a five-hundred-guest
              gala, anywhere in India or abroad.
            </p>
          </ScrollReveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal key={pillar.title} preset="scale" delay={i * 0.06}>
                  <GlassPanel className="group h-full p-6 transition-transform duration-500 hover:-translate-y-1.5">
                    <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--glitz-gold)]/35 bg-[var(--glitz-gold)]/10 text-[var(--glitz-gold)]">
                      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <h3 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{pillar.copy}</p>
                  </GlassPanel>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>


      {/* CTA */}
      <section className="v4-section-lg v4-dune-glow bg-[var(--glitz-surface)]">
        <div className="brand-container">
          <ScrollReveal preset="scale">
            <GlassPanel glow className="mx-auto max-w-3xl px-8 py-14 text-center sm:px-14">
              <h2 className="v4-display">Start with a conversation</h2>
              <p className="v4-standfirst mx-auto mt-4 max-w-lg">
                Your first consultation is free and without obligation. {BRAND_REPLY_HOURS_SHORT}.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <MagneticButton>
                  <BrandButton
                    href="/book-event"
                    onClick={() => analytics.ctaClick("book_consultation", "about_cta")}
                  >
                    Get a Free Proposal
                  </BrandButton>
                </MagneticButton>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => analytics.ctaClick("whatsapp", "about_cta")}
                  className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--glitz-gold)] hover:underline"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </GlassPanel>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
