import { generateSEO, breadcrumbSchema, PAGE_SEO } from "@/lib/seo";
import { WhyNexyyraView } from "@/brand/views/testimonials-view";

/* /testimonials 308s here (next.config.ts). No Review or AggregateRating
   markup: the page describes commitments and process, not reviews. */
export const metadata = generateSEO(PAGE_SEO.whyNexyyra);

export default function WhyNexyyraPage() {
  const schema = breadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Why Nexyyra", url: "/why-nexyyra" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <WhyNexyyraView />
    </>
  );
}
