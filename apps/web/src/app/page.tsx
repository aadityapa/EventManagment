import { generateSEO, faqSchema, speakableWebPageSchema, PAGE_SEO } from "@/lib/seo";
import { HomeView } from "@/brand";
import { HOME_FAQ_ITEMS } from "@/brand/data/faq";

// PAGE_SEO.home carries the brand-first fullTitle — the strongest entity signal.
export const metadata = generateSEO(PAGE_SEO.home);

/**
 * No BreadcrumbList here: the homepage shows no trail, and a one-item list
 * says nothing. speakableWebPageSchema fills the page name from PAGE_SEO.
 */
export default function HomePage() {
  const homeFaqs = faqSchema(HOME_FAQ_ITEMS.map((f) => ({ question: f.question, answer: f.answer })));
  // Selectors match what the hero actually renders: the H1 and its lead line.
  const speakable = speakableWebPageSchema("/", ["h1", ".luxury-hero__copy"]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakable) }} />
      <HomeView />
    </>
  );
}
