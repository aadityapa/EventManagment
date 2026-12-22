import { StitchRoute } from "@/components/stitch/stitch-route";
import { PageHero } from "@/components/shared/page-hero";
import { HOTJAR_ID } from "@/lib/analytics";
import { SITE_CONFIG } from "@/lib/constants";
import { pageSEO } from "@/lib/seo";
import { LEGAL_UPDATED_LABEL } from "@/lib/sitemap-lastmod";

export const metadata = pageSEO("privacy");

const email = (
  <a
    href={`mailto:${SITE_CONFIG.email}`}
    className="text-primary hover:underline"
    data-cta="legal_privacy_email"
    data-cta-location="legal_body"
  >
    {SITE_CONFIG.email}
  </a>
);

export default function PrivacyPage() {
  const analyticsTools = HOTJAR_ID === null ? "Google Analytics" : "Google Analytics and Hotjar";

  return (
    <StitchRoute screen="privacy">
    <>
      <PageHero title="Privacy Policy" subtitle={`Last updated: ${LEGAL_UPDATED_LABEL}`} />

      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none space-y-8">
            <div className="glass-card p-6" id="who-we-are">
              <h2 className="font-display text-xl font-semibold">1. Who We Are</h2>
              <p className="mt-3 text-muted leading-relaxed">
                {SITE_CONFIG.legalName}, trading as {SITE_CONFIG.shortName} (&quot;we&quot; or
                &quot;us&quot;), runs this website. This policy sets out what personal information
                the site asks you for, why we ask for it, who processes it on our behalf, and how
                you can see, correct or remove it.
              </p>
            </div>

            <div className="glass-card p-6" id="what-each-form-collects">
              <h2 className="font-display text-xl font-semibold">2. What Each Form Collects, and Why</h2>
              <ul className="mt-3 list-inside list-disc space-y-2 text-muted">
                <li>
                  <strong className="text-foreground">Proposal, contact and call-back forms</strong> — your
                  name and phone number, and where you choose to share them, your email, event type, date,
                  city, guest count, budget range and message. We use these to reply and to prepare your
                  proposal, nothing else.
                </li>
                <li>
                  <strong className="text-foreground">Newsletter</strong> — your email address, used only to
                  send you the planning notes you signed up for.
                </li>
                <li>
                  <strong className="text-foreground">Account registration</strong> — your name, email and
                  password, plus a phone number if you add one, so you can sign in and follow your booking.
                </li>
                <li>
                  <strong className="text-foreground">Bookings and payments</strong> — your event and payment
                  records. Card and UPI details are entered on Razorpay&apos;s own checkout; we never see or
                  store them.
                </li>
              </ul>
            </div>

            <div className="glass-card p-6" id="how-inquiries-reach-us">
              <h2 className="font-display text-xl font-semibold">3. How Your Enquiry Reaches Us</h2>
              <p className="mt-3 text-muted leading-relaxed">
                When you submit a form, your details travel two ways: to our planning team&apos;s
                workspace over a secure webhook, and to our inbox as an email sent through Resend,
                our email delivery provider. If you message us on WhatsApp or call instead, that
                conversation stays on the channel you chose.
              </p>
            </div>

            <div className="glass-card p-6" id="cookies">
              <h2 className="font-display text-xl font-semibold">4. Cookies and Analytics</h2>
              <p className="mt-3 text-muted leading-relaxed">
                With your permission we use {analyticsTools} to understand which pages are read and
                where visitors drop off
                {HOTJAR_ID === null
                  ? "."
                  : "; Hotjar records how visitors move through pages (clicks, taps and scrolling) and sets its own cookies."}{" "}
                No analytics script loads before you choose Accept in the cookie notice, and
                declining changes nothing about how the site works.
              </p>
              <p className="mt-3 text-muted leading-relaxed">
                You can change your mind whenever you like from{" "}
                <a href="#cookies" data-consent-open="" className="text-primary hover:underline">
                  Cookie settings
                </a>
                , also linked in the footer of every page. Withdrawing consent stops the analytics
                from loading and deletes the {analyticsTools} cookies this site set in your browser.
              </p>
            </div>

            <div className="glass-card p-6" id="service-providers">
              <h2 className="font-display text-xl font-semibold">5. Service Providers We Rely On</h2>
              <ul className="mt-3 list-inside list-disc space-y-2 text-muted">
                <li><strong className="text-foreground">Vercel</strong> — hosts this website.</li>
                <li>
                  <strong className="text-foreground">{analyticsTools}</strong> — usage analytics, and only
                  after you consent.
                </li>
                <li>
                  <strong className="text-foreground">Resend</strong> — delivers form submissions to our
                  inbox by email, alongside the webhook to our team workspace.
                </li>
                <li><strong className="text-foreground">Razorpay</strong> — processes online payments on its own checkout.</li>
                <li>
                  <strong className="text-foreground">WhatsApp</strong> — carries conversations you start
                  with us there.
                </li>
                <li>
                  <strong className="text-foreground">Google Drive</strong> — hosts the event photographs
                  shown on this site; it receives no visitor data from our forms.
                </li>
              </ul>
              <p className="mt-3 text-muted leading-relaxed">
                We do not sell personal information, and we share it with no one beyond the
                providers above and anything the law requires.
              </p>
            </div>

            <div className="glass-card p-6" id="retention">
              <h2 className="font-display text-xl font-semibold">6. How Long We Keep It</h2>
              <p className="mt-3 text-muted leading-relaxed">
                Enquiry details are kept only as long as needed to respond and to plan the event you
                asked about. Booking and payment records are kept for as long as accounting and tax
                law obliges us to hold them. Ask us to delete your details and we will, unless a
                legal obligation requires a record to stay.
              </p>
            </div>

            <div className="glass-card p-6" id="your-rights">
              <h2 className="font-display text-xl font-semibold">7. Your Rights</h2>
              <p className="mt-3 text-muted leading-relaxed">
                You may ask what we hold about you, have it corrected, or have it deleted — write to{" "}
                {email} and we will act on it. Consent to analytics can be withdrawn at any time
                through the Cookie settings link above or in the footer.
              </p>
            </div>

            <div className="glass-card p-6" id="grievance">
              <h2 className="font-display text-xl font-semibold">8. Grievances</h2>
              <p className="mt-3 text-muted leading-relaxed">
                If you feel your information has been mishandled, address your complaint to the
                Grievance Officer, {SITE_CONFIG.legalName}, by email at {email}. Mark the subject
                line &quot;Privacy grievance&quot; so it is routed without delay.
              </p>
            </div>

            <div className="glass-card p-6" id="contact">
              <h2 className="font-display text-xl font-semibold">9. Reaching Us</h2>
              <p className="mt-3 text-muted leading-relaxed">
                Questions about this policy go to {email} or{" "}
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                  className="text-primary hover:underline"
                  data-cta="legal_privacy_call"
                  data-cta-location="legal_body"
                >
                  {SITE_CONFIG.phone}
                </a>
                . Our registered office is {SITE_CONFIG.legalName}, {SITE_CONFIG.streetAddress},{" "}
                {SITE_CONFIG.city}, {SITE_CONFIG.region} {SITE_CONFIG.postalCode}, India.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
    </StitchRoute>
  );
}
