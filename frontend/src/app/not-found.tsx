import Link from "next/link";
import { BrandButton } from "@/brand/primitives/brand-button";
import { generateSEO, PAGE_SEO } from "@/lib/seo";

/* `notFound`: no canonical or og:url (a 404 must not point at the homepage) and
   no robots tag of our own — Next.js already sends `noindex` with every 404. */
export const metadata = generateSEO(PAGE_SEO.notFound);

export default function NotFound() {
  return (
    <div className="brand-root flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <span className="brand-label mb-4">404</span>
      <h1 className="brand-display text-section-title font-bold">
        This Page Didn&apos;t Make <span className="brand-gold-text">the Guest List</span>
      </h1>
      <p className="mt-4 max-w-md text-muted">
        The link may have moved, or it never existed. Our twelve services and a planner are each one tap away.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <BrandButton href="/services">Browse Services</BrandButton>
        <Link
          href="/contact"
          className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[var(--glitz-border)] px-8 py-3 text-sm font-semibold text-primary transition-colors hover:border-[var(--glitz-gold)]"
        >
          Talk to a Planner
        </Link>
      </div>
    </div>
  );
}
