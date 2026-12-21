import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MetaAdsDetailTemplate } from "@/components/sections/package/MetaAdsDetailTemplate";
import {
  metaAdsDetails,
  metaAdsSlugs,
  type MetaAdsSlug,
} from "@/data/packages/metaAdsDetails";

interface MetaAdsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return metaAdsSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: MetaAdsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = metaAdsDetails[slug as MetaAdsSlug];
  if (!data) {
    return {};
  }
  return data.metadata;
}

export default async function MetaAdsDetailPage({
  params,
}: MetaAdsDetailPageProps) {
  const { slug } = await params;
  const data = metaAdsDetails[slug as MetaAdsSlug];

  if (!data) {
    notFound();
  }

  return <MetaAdsDetailTemplate data={data} />;
}
