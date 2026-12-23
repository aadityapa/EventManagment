import { HomeHero } from "@/brand/sections/home/hero";
import { HomeBelowFold } from "@/brand/views/home-below-fold";
import { ChapterRail } from "@/components/effects/chapter-rail";

/** Homepage chapters for the fixed side rail — ids must match the sections below. */
const HOME_CHAPTERS = [
  { id: "welcome", label: "Welcome" },
  { id: "expertise", label: "Services" },
  { id: "about", label: "About" },
  { id: "how-we-plan", label: "How We Plan" },
  { id: "the-build", label: "The Build" },
  { id: "featured-work", label: "Concepts" },
  { id: "where-we-plan", label: "Venues" },
  { id: "why-nexyyra", label: "Why Nexyyra" },
  { id: "plan", label: "Contact" },
];

/**
 * Nexyyra homepage — static server hero; below-fold sections lazy-loaded on scroll.
 */
export function HomeView() {
  return (
    <>
      <ChapterRail chapters={HOME_CHAPTERS} />
      <HomeHero />
      <HomeBelowFold />
    </>
  );
}
