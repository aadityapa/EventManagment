import { notFound } from "next/navigation";
import { services } from "@/data/cms";
import { getServiceFaqs } from "@/data/service-faqs";
import { generateSEO, breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/seo";
import { getServiceContextualLinks, getServicePageIntro, getServiceSeo } from "@/lib/wedding-internal-links";
import { getServiceMediaFromManifest } from "@/lib/media/query-readonly";
import { ServiceChapter } from "@/brand/templates/service-chapter";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * This Drive photo shows a real third-party building ("NAVRATNA" facade), so it
 * must never travel as a page's OG card; those pages fall back to the default
 * OG image instead.
 */
const THIRD_PARTY_BUILDING_ID = "1KEqaLeJksvJosN1aOKzcS3PUPPwAP9n2";

/** The service photo for share cards, or undefined to use the default OG image. */
function shareImage(image: string): string | undefined {
  return image.includes(THIRD_PARTY_BUILDING_ID) ? undefined : image;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  // A real 404 (not a noIndex page), so the 404 route emits the only robots tag.
  if (!service) notFound();

  const seo = getServiceSeo(slug);
  return generateSEO({
    title: seo?.title ?? service.title,
    description: seo?.description ?? service.description,
    path: `/services/${slug}`,
    image: shareImage(service.image),
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const serviceFaqs = getServiceFaqs(slug);
  const contextualLinks = getServiceContextualLinks(slug);
  const pageIntro = getServicePageIntro(slug);
  const galleryAssets = await getServiceMediaFromManifest(slug, 6);
  const related = services.filter((s) => s.slug !== slug).slice(0, 3);
  const schema = breadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: service.title, url: `/services/${slug}` },
  ]);
  const svcSchema = serviceSchema({
    name: service.title,
    description: service.description,
    slug: service.slug,
    image: shareImage(service.image),
    startingPrice: service.basePrice,
  });
  const faqLd = faqSchema(serviceFaqs);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(svcSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <ServiceChapter
        service={service}
        faqs={serviceFaqs}
        related={related}
        contextualLinks={contextualLinks}
        pageIntro={pageIntro}
        galleryAssets={galleryAssets}
      />
    </>
  );
}
