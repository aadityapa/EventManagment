import { generateSEO, contactPageSchema, PAGE_SEO } from "@/lib/seo";
import { ContactView } from "@/brand";

export const metadata = generateSEO(PAGE_SEO.contact);

/* ContactPage markup only — the old FAQ markup described answers this page
   never renders (and promised 24/7 support, which is not a commitment we make). */
export default function ContactPage() {
  const contactLd = contactPageSchema();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactLd) }} />
      <ContactView />
    </>
  );
}
