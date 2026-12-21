import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui";
import type { ServiceBlogPost } from "@/types";

export interface ServiceBlogSectionProps {
  heading: string;
  subtitle: string;
  viewMoreLabel: string;
  viewMoreHref: string;
  posts: ServiceBlogPost[];
}

export function ServiceBlogSection({
  heading,
  subtitle,
  viewMoreLabel,
  viewMoreHref,
  posts,
}: ServiceBlogSectionProps) {
  return (
    <section className="bg-background py-14 lg:py-16">
      <Container>
        <SectionHeading title={heading} subtitle={subtitle} align="center" />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="flex flex-col justify-between">
              <div>
                <Link href={post.href} className="block overflow-hidden">
                  <Image
                    src={post.imageSrc}
                    alt={post.title}
                    width={640}
                    height={360}
                    className="aspect-video w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                </Link>

                <h3 className="mt-5 font-heading text-base font-bold leading-snug text-brand-navy">
                  <Link href={post.href} className="hover:text-brand-accent">
                    {post.title}
                  </Link>
                </h3>

                <time className="mt-1.5 block text-xs text-text-subtle">
                  {post.date}
                </time>

                <div className="my-3 h-[2px] w-7 bg-border-subtle" />

                <p className="text-sm leading-relaxed text-text-muted">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-4">
                <Link
                  href={post.href}
                  className="text-xs font-semibold text-brand-accent hover:text-brand-accent-hover"
                >
                  {post.ctaLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={viewMoreHref}
            className="inline-flex items-center justify-center rounded-sm bg-brand-accent px-7 py-2.5 font-heading text-sm font-bold text-white shadow-cta transition-colors hover:bg-brand-accent-hover"
          >
            {viewMoreLabel}
          </Link>
        </div>
      </Container>
    </section>
  );
}
