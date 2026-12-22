import { StitchRoute } from "@/components/stitch/stitch-route";
import { PageHero } from "@/components/shared/page-hero";
import { SITE_CONFIG } from "@/lib/constants";
import { pageSEO } from "@/lib/seo";
import { LEGAL_UPDATED_LABEL } from "@/lib/sitemap-lastmod";

export const metadata = pageSEO("refund");

export default function RefundPage() {
  return (
    <StitchRoute screen="refund">
    <>
      <PageHero title="Refund Policy" subtitle={`Last updated: ${LEGAL_UPDATED_LABEL}`} />

      <section className="py-16 md:py-24">
        <div className="container-page max-w-3xl space-y-8">
          <div className="glass-card p-6">
            <h2 className="font-display text-xl font-semibold">1. Securing Your Date</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Every booking with {SITE_CONFIG.shortName} is confirmed by a 30% advance. The balance
              follows in the milestone payments written into your event contract.
            </p>
          </div>

          <div className="glass-card p-6">
            <h2 className="font-display text-xl font-semibold">2. If You Cancel</h2>
            <p className="mt-3 leading-relaxed text-muted">
              How much of the advance comes back depends on how far ahead you cancel:
            </p>
            <ul className="mt-3 list-inside list-disc space-y-2 text-muted">
              <li>Over 90 days ahead — we return 80% of the advance</li>
              <li>61 to 90 days ahead — we return 50% of the advance</li>
              <li>30 to 60 days ahead — we return 25% of the advance</li>
              <li>Under 30 days — the advance is not refunded, and vendor costs already committed may apply</li>
            </ul>
          </div>

          <div className="glass-card p-6">
            <h2 className="font-display text-xl font-semibold">3. Moving the Date</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Ask at least 45 days ahead and your first date change costs nothing, provided the
              venue and vendors can accommodate it. A further change may carry a fee.
            </p>
          </div>

          <div className="glass-card p-6">
            <h2 className="font-display text-xl font-semibold">4. Force Majeure</h2>
            <p className="mt-3 leading-relaxed text-muted">
              If a government restriction, a natural disaster or anything else beyond anyone&apos;s
              control stops an event, we work with you on a new date or hold your payment as credit
              for a future one.
            </p>
          </div>

          <div className="glass-card p-6">
            <h2 className="font-display text-xl font-semibold">5. How Refunds Are Paid</h2>
            <p className="mt-3 leading-relaxed text-muted">
              An approved refund is confirmed to you in writing and returned by the method you paid
              with — Razorpay, bank transfer or UPI.
            </p>
          </div>

          <div className="glass-card p-6">
            <h2 className="font-display text-xl font-semibold">6. Asking for a Refund</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Write to{" "}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-primary hover:underline">
                {SITE_CONFIG.email}
              </a>{" "}
              with your booking reference, or call{" "}
              <a href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`} className="text-primary hover:underline">
                {SITE_CONFIG.phone}
              </a>{" "}
              and we will take it from there.
            </p>
          </div>
        </div>
      </section>
    </>
    </StitchRoute>
  );
}
