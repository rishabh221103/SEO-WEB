import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SocialMediaDetailTemplate } from "@/components/sections/package/SocialMediaDetailTemplate";
import {
  socialMediaDetails,
  socialMediaSlugs,
  type SocialMediaSlug,
} from "@/data/packages/socialMediaDetails";

interface SocialMediaDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return socialMediaSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: SocialMediaDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = socialMediaDetails[slug as SocialMediaSlug];
  if (!data) {
    return {};
  }
  return data.metadata;
}

export default async function SocialMediaDetailPage({
  params,
}: SocialMediaDetailPageProps) {
  const { slug } = await params;
  const data = socialMediaDetails[slug as SocialMediaSlug];

  if (!data) {
    notFound();
  }

  return <SocialMediaDetailTemplate data={data} />;
}
