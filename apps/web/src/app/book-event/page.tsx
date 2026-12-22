import type { Metadata } from "next";
import { generateSEO, PAGE_SEO } from "@/lib/seo";
import { BookView } from "@/brand";
import { resolveBookingPrefill } from "@/components/booking/booking-data";

type BookEventPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function hasTrackingQuery(params: Record<string, string | string[] | undefined>) {
  return Object.entries(params).some(([, value]) => {
    if (Array.isArray(value)) return value.some((v) => v.trim() !== "");
    return typeof value === "string" && value.trim() !== "";
  });
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export async function generateMetadata({ searchParams }: BookEventPageProps): Promise<Metadata> {
  const params = await searchParams;

  return generateSEO({
    ...PAGE_SEO.bookEvent,
    // Pre-filled booking links (?service=, ?collection=, ?type=) are UX variants of one
    // page — keep canonical on /book-event and tell crawlers not to index them.
    noIndex: hasTrackingQuery(params),
  });
}

export default async function BookEventPage({ searchParams }: BookEventPageProps) {
  const params = await searchParams;
  const prefill = resolveBookingPrefill({
    service: first(params.service),
    type: first(params.type),
    collection: first(params.collection),
  });

  return <BookView prefill={prefill} />;
}
