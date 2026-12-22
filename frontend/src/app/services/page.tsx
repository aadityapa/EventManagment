import { generateSEO, itemListSchema, collectionPageSchema, PAGE_SEO } from "@/lib/seo";
import { ServicesView } from "@/brand";
import { services } from "@/data/cms";

export const metadata = generateSEO(PAGE_SEO.services);

/** Single-service starting fees by slug, handed to the client view so it never imports cms.ts. */
const STARTING_PRICES: Record<string, number> = Object.fromEntries(
  services.map((s) => [s.slug, s.basePrice]),
);

export default function ServicesPage() {
  const collectionLd = collectionPageSchema({
    name: PAGE_SEO.services.title,
    path: PAGE_SEO.services.path,
    description: PAGE_SEO.services.description,
  });
  const listLd = itemListSchema(
    services.map((s) => ({
      name: s.title,
      url: `/services/${s.slug}`,
      image: s.image,
    })),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      <ServicesView startingPrices={STARTING_PRICES} />
    </>
  );
}
