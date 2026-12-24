import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Button, Container, SectionHeading } from "@/components/ui";
import { blogPostsData } from "@/data/homepage";

const blogThumbs: Record<string, string> = {
  "query-fan-out": "/images/rbs/query-fan-out.jpg",
  "claude-skills-ppc": "/images/rbs/10-Claude-Skills-for-PPC-Marketers-1.png",
  "monitor-brand-ai-search": "/images/rbs/AI-search-monitoring.jpg",
};

export function BlogResourcesSection() {
  return (
    <section className="bg-[#f6f7f7] py-14 lg:py-16">
      <Container>
        <SectionHeading
          title={blogPostsData.heading}
          subtitle={blogPostsData.subtitle}
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {blogPostsData.posts.map((post) => {
            const thumbSrc = blogThumbs[post.id];
            return (
              <article
                key={post.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-[#f8f8f8] shadow-card transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-card-hover"
              >
                <div>
                  {thumbSrc && (
                    <img
                      src={thumbSrc}
                      alt={post.title}
                      className="h-44 w-full object-cover"
                    />
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-accent">
                      <Calendar className="h-3.5 w-3.5" />
                      <time>{post.date}</time>
                    </div>
                    <h5 className="mt-3 font-heading text-lg font-bold leading-snug text-brand-navy">
                      {post.title}
                    </h5>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link
                    href={post.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent hover:text-brand-accent-hover"
                  >
                    {post.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Button href={blogPostsData.showMoreHref} variant="outline" size="lg">
            {blogPostsData.showMoreLabel}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
