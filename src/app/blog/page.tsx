import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { QuoteAndLeadFormsSection } from "@/components/sections";
import { Breadcrumb } from "@/components/sections/service/Breadcrumb";
import { FloatingLeadWidgets } from "@/components/sections/service/FloatingLeadWidgets";
import { Badge, Container } from "@/components/ui";
import { blogPostsList } from "@/data/blog";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Blog & SEO Resources",
  description:
    "Actionable guides on eCommerce SEO, schema markup, AI search optimization, technical SEO, and PPC marketing.",
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
};

export default function BlogListingPage() {
  return (
    <main className="flex-1">
      <section className="border-b border-border-subtle bg-surface-slate py-10 lg:py-14">
        <Container>
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Blog" }]}
            currentPath="/blog"
          />

          <div className="mt-6 max-w-3xl">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Helpful Resources &amp; Blog
            </h1>
            <p className="mt-3 text-base leading-relaxed text-text-muted sm:text-lg">
              Actionable SEO, AI search optimization, technical architecture, and eCommerce growth playbooks from our strategy team.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-background py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPostsList.map((post) => (
              <article key={post.slug} className="flex flex-col justify-between">
                <div>
                  <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
                    <Image
                      src={post.imageSrc}
                      alt={post.title}
                      width={640}
                      height={360}
                      className="aspect-video w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="mt-4 flex items-center gap-2.5">
                    <Badge variant="accent">{post.category}</Badge>
                    <time className="text-xs text-text-subtle">{post.date}</time>
                  </div>

                  <h2 className="mt-3 font-heading text-lg font-bold leading-snug text-brand-navy">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-brand-accent"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <div className="my-3 h-[2px] w-7 bg-border-subtle" />

                  <p className="text-sm leading-relaxed text-text-muted">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-semibold text-brand-accent hover:text-brand-accent-hover"
                  >
                    Read More
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <QuoteAndLeadFormsSection />

      <FloatingLeadWidgets />
    </main>
  );
}
