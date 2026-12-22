import { generateSEO, itemListSchema, PAGE_SEO } from "@/lib/seo";
import { PortfolioView } from "@/brand";
import { BRAND_CASE_STUDIES } from "@/brand/data/content";
import { getPortfolioMedia } from "@/lib/media/server";

export const metadata = generateSEO(PAGE_SEO.portfolio);

export const revalidate = 60;

export default async function PortfolioPage() {
  const liveMedia = await getPortfolioMedia();

  // The case studies are illustrative concepts, never delivered work — the
  // list names say so.
  const schema = itemListSchema(
    BRAND_CASE_STUDIES.map((c) => ({
      name: `${c.title} · Illustrative Concept`,
      url: `/portfolio/${c.id}`,
      image: c.image,
    }))
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PortfolioView liveMedia={liveMedia} />
    </>
  );
}
