import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostTemplate } from "@/components/sections/blog/BlogPostTemplate";
import { blogPostsList, getBlogPostBySlug } from "@/data/blog";
import { siteConfig } from "@/data/siteConfig";

interface BlogPostRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPostsList.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.metaDescription,
    alternates: {
      canonical: `${siteConfig.url}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostRouteProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return <BlogPostTemplate post={post} />;
}
