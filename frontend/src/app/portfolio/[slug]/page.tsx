import { notFound } from "next/navigation";
import { BrandImage } from "@/brand/primitives/brand-image";
import { BRAND_CASE_STUDIES } from "@/brand/data/content";
import { imageAlt } from "@/brand/data/imagery";
import { conceptSEO, breadcrumbSchema, conceptPageSchema } from "@/lib/seo";

interface PortfolioCasePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BRAND_CASE_STUDIES.map((cs) => ({ slug: cs.id }));
}

export async function generateMetadata({ params }: PortfolioCasePageProps) {
  const { slug } = await params;
  const cs = BRAND_CASE_STUDIES.find((c) => c.id === slug);
  if (!cs) notFound();
  return conceptSEO(cs);
}

export default async function PortfolioCasePage({ params }: PortfolioCasePageProps) {
  const { slug } = await params;
  const cs = BRAND_CASE_STUDIES.find((c) => c.id === slug);
  if (!cs) notFound();

  const schema = breadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Portfolio", url: "/portfolio" },
    { name: cs.title, url: `/portfolio/${slug}` },
  ]);
  // A WebPage node, not a CreativeWork: this concept is not delivered work.
  const workLd = conceptPageSchema({
    name: cs.title,
    description: `Illustrative concept, not a delivered event. ${cs.story}`,
    slug,
    image: cs.image,
    genre: cs.category,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(workLd) }} />
      <div className="brand-root">
        <section className="relative flex min-h-[70svh] items-end overflow-hidden">
          <BrandImage src={cs.image} alt={imageAlt(cs.image)} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          <div className="brand-container relative w-full pb-16 pt-32">
            <div className="v5-glass-portal max-w-2xl px-8 py-10">
              <span className="v4-kicker mb-3">
                {cs.conceptLabel} · {cs.category}
              </span>
              <h1 className="v4-display text-white">{cs.title}</h1>
              <p className="v4-standfirst mt-4 text-white/80">{cs.story}</p>
              <p className="mt-4 text-sm text-[var(--glitz-gold)]">
                {cs.venue} · Planned for {cs.guests} guests · {cs.budget}
              </p>
            </div>
          </div>
        </section>

        <section className="v4-section bg-[var(--glitz-bg)]">
          <div className="brand-container grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="v4-display text-xl">The Challenge</h2>
              <p className="mt-4 text-[var(--text-secondary)]">{cs.challenge}</p>
            </div>
            <div>
              <h2 className="v4-display text-xl">The Approach</h2>
              <p className="mt-4 text-[var(--text-secondary)]">{cs.solution}</p>
            </div>
            <div className="lg:col-span-2">
              <h2 className="v4-display text-xl">The Plan</h2>
              <p className="mt-4 text-[var(--text-secondary)]">{cs.result}</p>
              <p className="mt-6 text-[var(--text-secondary)]">
                This study is an illustrative concept — it shows the scale and structure we plan
                for, not an event we have delivered. Ask for references from recent productions at
                your consultation.
              </p>
              <p className="mt-8 text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">{cs.client}</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
