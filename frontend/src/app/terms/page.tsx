import Link from "next/link";
import { StitchRoute } from "@/components/stitch/stitch-route";
import { PageHero } from "@/components/shared/page-hero";
import { SITE_CONFIG } from "@/lib/constants";
import { pageSEO } from "@/lib/seo";
import { LEGAL_UPDATED_LABEL } from "@/lib/sitemap-lastmod";

export const metadata = pageSEO("terms");

const SECTIONS: Array<{ title: string; content: React.ReactNode }> = [
  {
    title: "1. Agreeing to These Terms",
    content: `Using the ${SITE_CONFIG.shortName} website, or booking any of our services, means you accept these Terms and Conditions. If they are not acceptable to you, please do not book with us or use the site.`,
  },
  {
    title: "2. What We Provide",
    content: `${SITE_CONFIG.legalName} plans, manages and coordinates events. The exact scope, deliverables and price of your event are set out in your individual proposal and booking agreement, which govern alongside these terms.`,
  },
  {
    title: "3. Payments",
    content:
      "Your date is secured with a 30% advance; the balance falls due in the milestones written into your contract. We accept payment by Razorpay, bank transfer or UPI. Unless a document says otherwise, every price carries 18% GST on top.",
  },
  {
    title: "4. Cancellations and Date Changes",
    content: (
      <>
        What happens when a booking is cancelled or moved — including how much of the advance comes
        back to you — is set out in one place, our{" "}
        <Link href="/refund" prefetch={false} className="text-primary hover:underline">
          Refund &amp; Cancellation Policy
        </Link>
        . Events disrupted by force majeure are dealt with case by case.
      </>
    ),
  },
  {
    title: "5. What We Ask of You",
    content:
      "We plan from the information you give us, so it needs to be accurate, approvals need to arrive on time, and venue access must be arranged when we ask for it. Where a delay on the client side adds cost, that cost may be passed on.",
  },
  {
    title: "6. Limit of Our Liability",
    content: `${SITE_CONFIG.legalName}'s total liability for any event is capped at the fees actually paid for that event. We accept no liability for indirect, incidental or consequential losses connected to its delivery.`,
  },
  {
    title: "7. Intellectual Property",
    content: `Everything on this website — copy, designs and marketing material — belongs to ${SITE_CONFIG.legalName}. Who may use the photography and film from your event is agreed in your individual service agreement.`,
  },
  {
    title: "8. Governing Law",
    content:
      "Indian law governs these terms. Any dispute falls under the exclusive jurisdiction of the courts in Mumbai, Maharashtra.",
  },
];

export default function TermsPage() {
  return (
    <StitchRoute screen="terms">
    <>
      <PageHero title="Terms & Conditions" subtitle={`Last updated: ${LEGAL_UPDATED_LABEL}`} />

      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {SECTIONS.map((section) => (
              <div key={section.title} className="glass-card p-6">
                <h2 className="font-display text-xl font-semibold">{section.title}</h2>
                <p className="mt-3 text-muted leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
    </StitchRoute>
  );
}
