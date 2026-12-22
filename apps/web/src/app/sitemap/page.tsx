import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND_CASE_STUDIES } from "@/brand/data/content";
import { blogPosts, services } from "@/data/cms";
import { BrandHeader, BrandSection } from "@/brand/primitives/brand-section";
import { GlassPanel } from "@/brand/primitives/glass-panel";
import { LOCAL_SEO_PAGES } from "@/lib/local-seo-pages";
import { LOCATION_PAGES } from "@/lib/location-pages";
import { PAGE_SEO, generateSEO, collectionPageSchema, itemListSchema, pageGraphSchema } from "@/lib/seo";
import { SITEMAP_CHILDREN } from "@/lib/sitemap-entries";

export const metadata = generateSEO(PAGE_SEO.sitemap);

type LinkGroup = { title: string; links: { href: string; label: string }[] };

const MAIN_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/why-nexyyra", label: "Why Nexyyra" },
  { href: "/company", label: "Company information" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
  { href: "/book-event", label: "Get a Free Proposal" },
];

const groups: LinkGroup[] = [
  { title: "Main pages", links: MAIN_LINKS },
  {
    title: "Services",
    links: [{ href: "/services", label: "All services" }, ...services.map((s) => ({ href: `/services/${s.slug}`, label: s.title }))],
  },
  { title: "Cities we work in", links: LOCATION_PAGES.map((p) => ({ href: `/locations/${p.slug}`, label: p.city })) },
  { title: "Pune and Maharashtra", links: LOCAL_SEO_PAGES.map((p) => ({ href: `/${p.slug}`, label: p.title })) },
  {
    title: "Planning guides",
    links: [{ href: "/blog", label: "All guides" }, ...blogPosts.map((p) => ({ href: `/blog/${p.slug}`, label: p.title }))],
  },
  {
    title: "Portfolio and gallery",
    links: [
      { href: "/portfolio", label: "Portfolio" },
      { href: "/gallery", label: "Gallery" },
    ],
  },
  {
    // Case studies are illustrative, so every label carries the word "Concept".
    title: "Illustrative concepts",
    links: BRAND_CASE_STUDIES.map((cs) => ({ href: `/portfolio/${cs.id}`, label: `Concept: ${cs.title}` })),
  },
  {
    title: "Policies",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms and Conditions" },
      { href: "/refund", label: "Refund and Cancellation Policy" },
    ],
  },
];

export default function HtmlSitemapPage() {
  const allLinks = groups.flatMap((group) => group.links.map((link) => ({ name: link.label, url: link.href })));
  const sitemapLd = pageGraphSchema(
    collectionPageSchema({
      name: PAGE_SEO.sitemap.title,
      path: PAGE_SEO.sitemap.path,
      description: PAGE_SEO.sitemap.description,
    }),
    itemListSchema(allLinks),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sitemapLd) }} />
      <div className="brand-root">
        <section className="border-b border-[var(--glitz-border)] bg-[var(--glitz-surface)] py-16 md:py-24">
          <div className="brand-container">
            <span className="brand-label">Sitemap</span>
            <h1 className="brand-display mt-4 max-w-4xl text-[clamp(2.25rem,5vw,4rem)] font-bold leading-tight text-primary">
              Every Page, in One Place
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary">
              Services, cities, planning guides, illustrative concepts and our policies, grouped by topic so
              you can find what you need in a click.
            </p>
          </div>
        </section>

        <BrandSection>
          <div className="grid gap-6 lg:grid-cols-2">
            {groups.map((group) => (
              <GlassPanel key={group.title} className="p-6 sm:p-8">
                <h2 className="brand-display text-2xl font-semibold text-primary">{group.title}</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex items-start gap-2 text-sm font-medium text-secondary transition-colors hover:text-[var(--glitz-gold)]"
                      >
                        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--glitz-gold)]" aria-hidden="true" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </GlassPanel>
            ))}
          </div>
        </BrandSection>

        <BrandSection alt>
          <BrandHeader
            label="For search engines"
            title="Machine-Readable Sitemaps"
            subtitle="The same pages in the XML format search engines read. Visitors can use the links above."
            center
          />
          <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
            <a
              href="/sitemap.xml"
              className="rounded-full border border-[var(--glitz-border)] px-5 py-2.5 text-sm font-semibold text-secondary transition-colors hover:border-[var(--glitz-gold)] hover:text-[var(--glitz-gold)]"
            >
              Everything (XML)
            </a>
            {SITEMAP_CHILDREN.map((sitemap) => (
              <a
                key={sitemap.path}
                href={sitemap.path}
                className="rounded-full border border-[var(--glitz-border)] px-5 py-2.5 text-sm font-semibold text-secondary transition-colors hover:border-[var(--glitz-gold)] hover:text-[var(--glitz-gold)]"
              >
                {sitemap.label} (XML)
              </a>
            ))}
          </div>
        </BrandSection>
      </div>
    </>
  );
}
