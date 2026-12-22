import Link from "next/link";
import { pageSEO, breadcrumbSchema, ORG_ID } from "@/lib/seo";
import { ENTITY_FACTS, SITE_CONFIG } from "@/lib/constants";
import { TEAM_MEMBERS } from "@/data/team";
import { PageHero } from "@/components/shared/page-hero";

export const metadata = pageSEO("company");

/** Service-area entries that are regions rather than cities — said in prose, not listed. */
const REGION_AREAS = new Set(["Maharashtra", "India", "International destinations"]);
const CITIES = ENTITY_FACTS.serviceAreas.filter((area) => !REGION_AREAS.has(area));
const website = SITE_CONFIG.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** One canonical statement of the legal entity behind the brand. */
export default function CompanyPage() {
  const founders = TEAM_MEMBERS.filter((m) => m.founder);
  const breadcrumbs = breadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Company", url: "/company" },
  ]);
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_CONFIG.url}/company#aboutpage`,
    url: `${SITE_CONFIG.url}/company`,
    name: "Company Information and CIN",
    mainEntity: { "@id": ORG_ID },
  };

  const facts: Array<{ label: string; value: string }> = [
    { label: "Legal name", value: SITE_CONFIG.legalName },
    { label: "Trade name", value: SITE_CONFIG.shortName },
    { label: "CIN", value: SITE_CONFIG.cin },
    { label: "Incorporated", value: "2026, as a private limited company in India" },
    { label: "Website", value: website },
    { label: "Email", value: SITE_CONFIG.email },
    { label: "Phone and WhatsApp", value: SITE_CONFIG.phone },
    { label: "Registered office", value: `${SITE_CONFIG.streetAddress}, ${SITE_CONFIG.city}, ${SITE_CONFIG.region} ${SITE_CONFIG.postalCode}, India` },
    { label: "Delivery & Coordination Office", value: "Pune, Maharashtra" },
    { label: "Languages", value: ENTITY_FACTS.languages.join(", ") },
    { label: "Service areas", value: `${CITIES.join(", ")}; across India and at international destinations` },
    { label: "Payment methods", value: "Razorpay, bank transfer or UPI" },
    { label: "Booking terms", value: "A 30% advance secures the date; the balance is paid in milestones." },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <PageHero
        title="Company Information"
        subtitle={SITE_CONFIG.legalName}
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div className="glass-card p-6">
              <h2 className="font-display text-xl font-semibold">The Company on Record</h2>
              <p className="mt-3 text-muted leading-relaxed">
                <strong>{SITE_CONFIG.shortName}</strong> is the trade name of{" "}
                <strong>{SITE_CONFIG.legalName}</strong>, a private limited company registered in
                India under CIN {SITE_CONFIG.cin}. The two names describe one and the same company,
                and <strong>{website}</strong> is its only official website.
              </p>
              <dl className="mt-5 space-y-3">
                {facts.map((f) => (
                  <div key={f.label} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                    <dt className="min-w-[220px] text-sm font-medium text-muted">{f.label}</dt>
                    <dd className="text-sm leading-relaxed">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="glass-card p-6">
              <h2 className="font-display text-xl font-semibold">Founders &amp; Incorporation</h2>
              <p className="mt-3 text-muted leading-relaxed">
                <strong>Yash Bajaj</strong> started the {SITE_CONFIG.shortName} brand, which plans
                weddings, corporate events, concerts and destination celebrations across India. The
                business took its present legal form in 2026, when it was incorporated as{" "}
                {SITE_CONFIG.legalName} with <strong>Aaditya Padiya</strong> and{" "}
                <strong>Amey Korde</strong> joining as co-founders. Brand and company are one
                continuous business.
              </p>
            </div>

            <div className="glass-card p-6">
              <h2 className="font-display text-xl font-semibold">Leadership</h2>
              <ul className="mt-3 space-y-2">
                {founders.map((m) => (
                  <li key={m.slug} className="text-muted leading-relaxed">
                    <strong className="text-foreground">{m.name}</strong> — {m.role}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-muted leading-relaxed">
                Profiles of the whole team are on our{" "}
                <Link href="/about" className="underline">About page</Link>.
              </p>
            </div>

            <div className="glass-card p-6">
              <h2 className="font-display text-xl font-semibold">Official Profiles</h2>
              <ul className="mt-3 space-y-2 text-muted">
                <li>
                  Instagram:{" "}
                  <a href={SITE_CONFIG.social.instagram} rel="me noopener" target="_blank" className="underline">
                    {SITE_CONFIG.social.instagram}
                  </a>
                </li>
              </ul>
              <p className="mt-3 text-sm text-muted">
                No other social media profile is run by {SITE_CONFIG.legalName}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
