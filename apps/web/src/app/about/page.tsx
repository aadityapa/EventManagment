import { generateSEO, breadcrumbSchema, aboutPageSchema, PAGE_SEO } from "@/lib/seo";
import { companyProfile } from "@/data/cms";
import { TEAM_MEMBERS } from "@/data/team";
import { AboutView } from "@/brand";

export const metadata = generateSEO(PAGE_SEO.about);

export default function AboutPage() {
  const schema = breadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ]);
  // AboutPage + a Person node for each member rendered in the team section.
  const teamSchema = aboutPageSchema({ description: companyProfile.introduction, people: TEAM_MEMBERS });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchema) }} />
      <AboutView />
    </>
  );
}
