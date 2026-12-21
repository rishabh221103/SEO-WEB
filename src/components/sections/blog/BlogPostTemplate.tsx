import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { QuoteAndLeadFormsSection } from "@/components/sections";
import { Breadcrumb } from "@/components/sections/service/Breadcrumb";
import { FloatingLeadWidgets } from "@/components/sections/service/FloatingLeadWidgets";
import { ProposalForm } from "@/components/sections/service/ProposalForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge, Container } from "@/components/ui";
import { blogFeaturedLogos, blogPostsList } from "@/data/blog";
import { siteConfig } from "@/data/siteConfig";
import type { BlogPost } from "@/types";

export interface BlogPostTemplateProps {
  post: BlogPost;
}

export function BlogPostTemplate({ post }: BlogPostTemplateProps) {
  const relatedPosts = blogPostsList
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/blog/${post.slug}`,
    },
  };

  return (
    <main className="flex-1">
      <JsonLd data={articleJsonLd} />

      {/* Top Hero Section matching screenshot */}
      <section className="border-b border-border-subtle bg-surface-slate py-10 lg:py-14">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Column */}
            <div className="space-y-5 lg:col-span-7">
              <Breadcrumb
                items={[
                  { label: "Home", href: "/" },
                  { label: "Blog", href: "/blog" },
                  { label: post.title },
                ]}
                currentPath={`/blog/${post.slug}`}
              />

              <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl">
                {post.title}
              </h1>

              <div className="h-[2.5px] w-8 bg-brand-navy" />

              <p className="text-base leading-relaxed text-text-muted">
                {post.heroIntro}
              </p>

              <ul className="space-y-2 pt-1 text-sm font-medium text-brand-navy">
                {post.heroBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-navy"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Our Work Featured On */}
              <div className="pt-4">
                <p className="inline-block border-b-2 border-brand-accent pb-1 font-heading text-sm font-bold text-brand-navy">
                  Our Work Featured On
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-4">
                  {blogFeaturedLogos.map((logo) => (
                    <Image
                      key={logo.name}
                      src={logo.src}
                      alt={logo.name}
                      width={130}
                      height={36}
                      className="h-7 w-auto object-contain"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Request A Free Audit Card */}
            <div className="lg:col-span-5 lg:pl-6">
              <ProposalForm title="Request A Free Audit" />
            </div>
          </div>
        </Container>
      </section>

      {/* Main Article + Sticky Sidebar */}
      <section className="bg-background py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Article Column */}
            <article className="space-y-8 lg:col-span-8">
              <div className="overflow-hidden rounded-xl border border-border-subtle">
                <Image
                  src={post.imageSrc}
                  alt={post.title}
                  width={960}
                  height={540}
                  priority
                  className="aspect-video w-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 border-b border-border-subtle pb-5 text-xs font-medium text-text-muted">
                <Badge variant="accent">{post.category}</Badge>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-brand-accent" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-brand-accent" />
                  {post.readTime}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-brand-accent" />
                  {post.author}
                </span>
              </div>

              {/* Article Sections */}
              <div className="space-y-10">
                {post.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24 space-y-4"
                  >
                    <h2 className="font-heading text-2xl font-bold text-brand-navy">
                      {section.heading}
                    </h2>

                    {section.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-base leading-relaxed text-text-muted"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-2.5 pl-1 text-sm leading-relaxed text-text-muted sm:text-base">
                        {section.bullets.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.codeSnippet && (
                      <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-brand-navy p-5 text-xs leading-relaxed text-slate-100 sm:text-sm">
                        <code>{section.codeSnippet.code}</code>
                      </pre>
                    )}
                  </section>
                ))}
              </div>
            </article>

            {/* Sticky Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                {/* Table of Contents */}
                <div className="rounded-xl border border-border-subtle bg-surface-slate p-6 shadow-card">
                  <h2 className="font-heading text-base font-bold text-brand-navy">
                    Table of Contents
                  </h2>
                  <nav aria-label="Table of contents" className="mt-4">
                    <ol className="space-y-2.5 text-sm">
                      {post.sections.map((section, idx) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className="flex items-start gap-2 text-text-muted transition-colors hover:text-brand-accent"
                          >
                            <span className="font-semibold text-brand-accent">
                              {idx + 1}.
                            </span>
                            <span>{section.heading}</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                </div>

                {/* Service CTA Card */}
                <div className="rounded-xl bg-brand-navy p-6 text-white shadow-card">
                  <h3 className="font-heading text-lg font-bold text-white">
                    Need Done-for-You eCommerce SEO?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Let our team implement rich schema markup, fix technical crawl bottlenecks, and grow your store revenue.
                  </p>
                  <Link
                    href="/services/ecommerce-seo"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-sm bg-brand-accent px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-accent-hover"
                  >
                    Explore eCommerce SEO
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {/* Related Posts */}
                <div className="rounded-xl border border-border-subtle bg-white p-6 shadow-card">
                  <h3 className="font-heading text-base font-bold text-brand-navy">
                    Related Articles
                  </h3>
                  <ul className="mt-4 space-y-3.5">
                    {relatedPosts.map((rel) => (
                      <li
                        key={rel.slug}
                        className="border-b border-border-subtle pb-3 last:border-none last:pb-0"
                      >
                        <Link
                          href={`/blog/${rel.slug}`}
                          className="text-sm font-semibold leading-snug text-brand-navy hover:text-brand-accent"
                        >
                          {rel.title}
                        </Link>
                        <p className="mt-1 text-xs text-text-subtle">
                          {rel.date}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <QuoteAndLeadFormsSection />

      <FloatingLeadWidgets />
    </main>
  );
}
