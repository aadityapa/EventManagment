import { generateSEO, itemListSchema, collectionPageSchema, breadcrumbSchema, pageGraphSchema, PAGE_SEO } from "@/lib/seo";
import { BlogView } from "@/brand";
import { blogPosts } from "@/data/cms";

export const metadata = generateSEO(PAGE_SEO.blog);

export default function BlogPage() {
  const blogLd = pageGraphSchema(
    breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }]),
    collectionPageSchema({
      name: PAGE_SEO.blog.title,
      path: PAGE_SEO.blog.path,
      description: PAGE_SEO.blog.description,
    }),
    itemListSchema(
      blogPosts.map((p) => ({
        name: p.title,
        url: `/blog/${p.slug}`,
        image: p.image,
      })),
    ),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogLd) }} />
      <BlogView />
    </>
  );
}
