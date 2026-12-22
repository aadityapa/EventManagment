import { generateSEO, faqSchema, offerCatalogSchema, PAGE_SEO } from "@/lib/seo";
import { PricingView } from "@/brand";
import { faqsInCategory } from "@/brand/data/faq";
import { BRAND_INVESTMENTS } from "@/brand/data/content";

export const metadata = generateSEO({
  ...PAGE_SEO.pricing,
  keywords: [
    "Event Planner Pricing Pune",
    "Wedding Planner Cost Pune",
    "Corporate Event Budget India",
    "Event Management Packages",
  ],
});

/* The same questions the page's accordion renders (PricingView selects the
   identical categories), so the FAQ markup never lists an unrendered answer. */
const PRICING_FAQS = [
  ...faqsInCategory("Getting started"),
  ...faqsInCategory("Collections"),
  ...faqsInCategory("Payments"),
];

export default function PricingPage() {
  const faqLd = faqSchema(PRICING_FAQS.map((f) => ({ question: f.question, answer: f.answer })));
  /* Collections only — the page shows no single-service price list, so none is marked up. */
  const offersLd = offerCatalogSchema(BRAND_INVESTMENTS);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offersLd) }} />
      <PricingView />
    </>
  );
}
