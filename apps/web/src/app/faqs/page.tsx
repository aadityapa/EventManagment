import { generateSEO, PAGE_SEO } from "@/lib/seo";
import { FaqsView } from "@/brand";

export const metadata = generateSEO(PAGE_SEO.faqs);

export default function FaqsPage() {
  return <FaqsView />;
}
