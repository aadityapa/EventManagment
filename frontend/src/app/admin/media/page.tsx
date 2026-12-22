import Link from "next/link";
import { MediaUploader } from "@/components/media";

export const metadata = {
  title: "Photo library | Nexyyra team",
  robots: { index: false, follow: false },
};

export default function AdminMediaPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--glitz-gold)]">
              Team area
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold">
              Photo library
            </h1>
            <p className="mt-2 text-sm text-muted">
              Add event photographs here, or to the shared photo folder. New photos appear on the site after the
              next library refresh.
            </p>
          </div>
          <Link
            href="/admin"
            className="text-sm font-medium text-[var(--glitz-gold)] hover:underline"
          >
            ← Admin overview
          </Link>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm sm:p-8">
          <MediaUploader />
        </div>

        <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 text-sm text-muted">
          <p className="font-semibold text-[var(--text-primary)]">Before you upload</p>
          <ul className="mt-3 list-inside list-disc space-y-1.5">
            <li>Use JPG, PNG, WebP or AVIF files of 15 MB or less, sorted by event type.</li>
            <li>Upload only photographs Nexyyra owns or has written permission to publish.</li>
            <li>Describe what is in frame in the alt text; never name a client, guest or venue.</li>
            <li>After uploading, refresh the library with the button above so new photos are picked up.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
