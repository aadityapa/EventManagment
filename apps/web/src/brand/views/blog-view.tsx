"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, type TargetAndTransition, type Variants } from "framer-motion";
import { Calendar, Clock, ArrowUpRight } from "lucide-react";
import { BrandImage } from "@/brand/primitives/brand-image";
import { GlassPanel } from "@/brand/primitives/glass-panel";
import { BRAND_IMAGES, imageAlt } from "@/brand/data/imagery";
import { blogPosts } from "@/data/cms";
import { BLOG_AUTHOR } from "@/data/blog-content";
import { BLOG_CATEGORIES } from "@/data/blog-topics";
import { DUR, EASE, STAGGER, ScrollReveal, useSafeReducedMotion } from "@/lib/motion";
import { formatDate, cn } from "@/lib/utils";

type CategoryFilter = "All" | (typeof BLOG_CATEGORIES)[number];

/** Published posts per category, counted from the data so the chips never drift. */
const CATEGORY_COUNTS = new Map<CategoryFilter, number>(
  BLOG_CATEGORIES.map((c) => [c, blogPosts.filter((p) => p.category === c).length]),
);

/** Only categories with at least one published post get a chip. */
const CATEGORY_FILTERS: CategoryFilter[] = [
  "All",
  ...BLOG_CATEGORIES.filter((c) => (CATEGORY_COUNTS.get(c) ?? 0) > 0),
];

/** "3 min read" — readTime is computed from the article's real word count in data/cms.ts. */
const readLabel = (readTime: string) => `${readTime} read`;

/**
 * Each card reveals on its own as it enters the viewport. A single reveal on
 * the whole grid needed 10% of a very tall container in view, which a phone
 * screen can never show, so the grid stayed hidden. The column offset keeps
 * the original left-then-right stagger.
 */
const cardReveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (column: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: DUR.base, ease: EASE.luxe, delay: column * STAGGER.base },
  }),
};

/** Resting state, applied instantly for reduced-motion visitors. */
const REDUCED_VISIBLE: TargetAndTransition = { opacity: 1, y: 0, transition: { duration: 0 } };

function RevealCard({ column, children }: { column: number; children: ReactNode }) {
  const reduced = useSafeReducedMotion();
  return (
    <motion.div
      variants={cardReveal}
      custom={column}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      animate={reduced ? REDUCED_VISIBLE : undefined}
    >
      {children}
    </motion.div>
  );
}

export function BlogView() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const featured = blogPosts[0];

  const filteredPosts =
    category === "All" ? blogPosts : blogPosts.filter((p) => p.category === category);

  return (
    <div className="brand-root">
      {/* Hero */}
      <section className="relative flex min-h-[68svh] items-end overflow-hidden">
        <BrandImage
          src={BRAND_IMAGES.blog[0]}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/45 to-black/20" />
        <div className="brand-container relative w-full pb-16 pt-32 sm:pb-20">
          <GlassPanel textSafe className="max-w-2xl px-8 py-10 sm:px-10">
            <span className="v4-kicker mb-4">Nexyyra Planning Notes</span>
            <h1 className="v4-display text-white">
              Planning <span className="v4-gold-text">Notes</span>
            </h1>
            <p className="v4-standfirst mt-4 text-white/80">
              Practical guides to weddings, corporate events and celebrations — budgets, venues and
              timelines.
            </p>
          </GlassPanel>
        </div>
      </section>

      <section className="v4-section">
        <div className="brand-container">
          {/* Category chips */}
          <div
            role="group"
            aria-label="Filter the notes by topic"
            className="mb-10 flex flex-wrap justify-center gap-2"
          >
            {CATEGORY_FILTERS.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-semibold transition-all",
                  category === c
                    ? "border-[var(--glitz-gold)] bg-[var(--glitz-gold)]/10 text-[var(--glitz-gold)] shadow-[var(--v4-glow-gold)]"
                    : "border-[var(--glitz-border)] text-muted hover:border-[var(--glitz-gold)]/40"
                )}
              >
                {c}
                {c !== "All" && (
                  <span className="ml-1 opacity-60">({CATEGORY_COUNTS.get(c) ?? 0})</span>
                )}
              </button>
            ))}
          </div>

          {/* Featured guide */}
          {category === "All" && featured && (
            <ScrollReveal preset="reveal" className="mb-12">
              <Link href={`/blog/${featured.slug}`} className="group block">
                <GlassPanel className="grid overflow-hidden p-0 lg:grid-cols-2">
                  <div className="relative min-h-[360px] overflow-hidden">
                    <BrandImage
                      src={featured.image}
                      alt={imageAlt(featured.image)}
                      fill
                      sizes="50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-6 top-6 rounded-full bg-[var(--glitz-gold)] px-4 py-1 text-xs font-bold text-[#0A0A0A]">
                      Featured Guide
                    </span>
                  </div>
                  <div className="flex flex-col justify-center p-8 lg:p-12">
                    <div className="flex flex-wrap gap-2">
                      {featured.tags.map((t) => (
                        <span key={t} className="text-xs font-semibold text-[var(--glitz-gold)]">
                          {t}
                        </span>
                      ))}
                    </div>
                    <h2 className="v4-title mt-4 group-hover:text-[var(--glitz-gold)]">
                      {featured.title}
                    </h2>
                    <p className="v4-body mt-4 text-muted">{featured.excerpt}</p>
                    <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted">
                      <span>{BLOG_AUTHOR}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time>
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {readLabel(featured.readTime)}
                      </span>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[var(--glitz-gold)]">
                      Read the guide{" "}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </GlassPanel>
              </Link>
            </ScrollReveal>
          )}

          {/* Article grid */}
          <div className="grid gap-8 md:grid-cols-2">
            {(category === "All" ? blogPosts.slice(1) : filteredPosts).map((post, i) => (
              <RevealCard key={post.slug} column={i % 2}>
                <Link href={`/blog/${post.slug}`} className="group block h-full">
                  <GlassPanel className="h-full overflow-hidden p-0 transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--v4-glow-gold)]">
                    <div className="relative h-56 overflow-hidden">
                      <BrandImage
                        src={post.image}
                        alt={imageAlt(post.image)}
                        fill
                        sizes="50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <span className="v4-kicker text-[0.65rem]">{post.category}</span>
                      <h3 className="mt-2 font-display text-xl font-semibold group-hover:text-[var(--glitz-gold)]">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted line-clamp-2">{post.excerpt}</p>
                      <p className="mt-4 text-xs text-muted">
                        {BLOG_AUTHOR} · <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> ·{" "}
                        {readLabel(post.readTime)}
                      </p>
                    </div>
                  </GlassPanel>
                </Link>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
