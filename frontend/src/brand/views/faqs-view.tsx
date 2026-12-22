import Link from "next/link";
import { GLITZ_FAQS } from "@/brand/data/faq";
import { BRAND_REPLY_HOURS } from "@/brand/data/reply-hours";
import { AEO_FEATURED_FAQS } from "@/lib/geo-content";
import { faqSchema } from "@/lib/seo";
import { BrandPageHero } from "@/brand/primitives/brand-hero";
import { BrandSection } from "@/brand/primitives/brand-section";
import { BrandFaqAccordion } from "@/brand/primitives/brand-faq-accordion";
import { BRAND_IMAGES } from "@/brand/data/imagery";

const AEO_FAQ_ITEMS = AEO_FEATURED_FAQS.map((f) => ({ ...f, category: "Asked Most Often" }));
const ALL_FAQS = [...AEO_FAQ_ITEMS, ...GLITZ_FAQS];

export function FaqsView() {
  const schema = faqSchema(ALL_FAQS);
  const categories = Array.from(new Set(ALL_FAQS.map((f) => f.category)));

  return (
    <div className="brand-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <BrandPageHero label="Questions" title="Before You Inquire" subtitle="Straight answers on prices, payments and planning." image={BRAND_IMAGES.corporate[1]} />
      <BrandSection>
        <div className="mx-auto max-w-3xl">
          {categories.map((cat) => (
            <div key={cat} className="mb-12">
              <h2 className="mb-4 brand-display text-xl font-semibold text-[var(--glitz-gold)]">{cat}</h2>
              <BrandFaqAccordion items={ALL_FAQS.filter((f) => f.category === cat)} location="faqs_page" />
            </div>
          ))}
          <div className="lux-card lux-panel p-8 text-center">
            <h3 className="brand-display text-xl font-bold">Didn&apos;t find your answer?</h3>
            <p className="mt-3 text-sm text-muted">Ask us directly. {BRAND_REPLY_HOURS}</p>
            <Link href="/book-event" className="luxury-button luxury-button--gold mt-5">Get a Free Proposal</Link>
          </div>
        </div>
      </BrandSection>
    </div>
  );
}
