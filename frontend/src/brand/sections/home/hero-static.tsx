import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { HeroCarouselBackground } from "@/brand/sections/home/hero-carousel-bg";
import { HeroReveal } from "@/brand/sections/home/hero-reveal";
import { HeroScrollCue } from "@/brand/sections/home/hero-scroll-cue";
import { LogoCoin } from "@/components/three/logo-coin";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

type HeroStaticProps = {
  slides: string[];
};

/**
 * Server-rendered homepage hero — luxury two-column: editorial copy left,
 * glowing gold brand logo right, over the live event-imagery backdrop.
 * Copy: what we do, for whom and where (master's cover message); the three
 * tiles are commitments the business controls, never statistics.
 */
export function HeroStatic({ slides }: HeroStaticProps) {
  return (
    <section
      id="welcome"
      aria-label="Introduction"
      className="luxury-hero relative flex min-h-svh items-center overflow-hidden border-b border-white/10 bg-[#050814]"
    >
      <HeroCarouselBackground slides={slides} />
      <div className="luxury-hero__veil" aria-hidden />
      <div className="luxury-hero__aurora" aria-hidden />
      <div className="luxury-hero__grid" aria-hidden />

      <div className="brand-container relative z-10 grid w-full items-center gap-10 py-24 pb-16 sm:gap-12 sm:py-28 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(380px,0.85fr)] lg:py-32 xl:gap-16">
        <div className="max-w-3xl">
          {/* Staged first-load reveal: eyebrow → h1 → copy → CTAs → commitments
              (~100ms stagger). Each stage is server-rendered text passed into a
              tiny client wrapper that animates opacity/transform only. */}
          <HeroReveal>
            <div className="luxury-hero__eyebrow">
              <span className="luxury-hero__eyebrow-line" aria-hidden />
              Nexyyra Events · Pune
            </div>
          </HeroReveal>

          <HeroReveal delay={0.1}>
            <h1 className="luxury-hero__title">
              Luxury Weddings &amp; Corporate Events,
              <span className="luxury-hero__accent"> End-to-End</span>
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.2}>
            <p className="luxury-hero__copy">
              From Pune to destinations across India, one accountable team designs, produces and
              runs your occasion.
            </p>
          </HeroReveal>

          <HeroReveal delay={0.3}>
            <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/book-event"
                data-cta="home_hero_proposal"
                data-cta-location="hero"
                className="luxury-button luxury-button--purple tap-target"
              >
                Get a Free Proposal
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="home_hero_whatsapp"
                data-cta-location="hero"
                className="luxury-button luxury-button--ghost tap-target"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp a Planner
              </a>
              <Link
                href="/services"
                data-cta="home_hero_services"
                data-cta-location="hero"
                className="luxury-button luxury-button--text tap-target"
              >
                All Twelve Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </HeroReveal>

          {/* Commitments — policies the business sets and keeps, no figures it cannot prove. */}
          <HeroReveal delay={0.4}>
            <dl className="luxury-hero__metrics">
              <div>
                <dt>One</dt>
                <dd>Event Director</dd>
              </div>
              <div>
                <dt>48-Hour</dt>
                <dd>Itemised Proposal</dd>
              </div>
              <div>
                <dt>Free</dt>
                <dd>First Consultation</dd>
              </div>
            </dl>
          </HeroReveal>

          {/* Entity line — exact legal name in visible homepage HTML. */}
          <p className="mt-7 text-[0.7rem] uppercase tracking-[0.18em] text-white/45 sm:mt-8">
            {SITE_CONFIG.legalName}
            <span className="mx-2 text-white/25" aria-hidden>•</span>
            Delivery &amp; Coordination Office — Pune
          </p>
        </div>

        <div className="luxury-hero__stage" aria-hidden>
          <div className="luxury-hero__logo-orbit">
            {/* True 3D rotating brand coin (three.js), CSS fallback inside */}
            <LogoCoin />
          </div>
        </div>
      </div>

      {/* Decorative scroll cue — fades out with the same hero scroll progress
          as the backdrop zoom; hidden on short viewports. */}
      <HeroScrollCue />
    </section>
  );
}
