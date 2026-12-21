import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalSeoDetailTemplate } from "@/components/sections/package/LocalSeoDetailTemplate";
import {
  localSeoDetails,
  localSeoSlugs,
  type LocalSeoSlug,
} from "@/data/packages/localSeoDetails";

interface LocalSeoDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return localSeoSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: LocalSeoDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = localSeoDetails[slug as LocalSeoSlug];
  if (!data) {
    return {};
  }
  return data.metadata;
}

export default async function LocalSeoDetailPage({
  params,
}: LocalSeoDetailPageProps) {
  const { slug } = await params;
  const data = localSeoDetails[slug as LocalSeoSlug];

  if (!data) {
    notFound();
  }

  return <LocalSeoDetailTemplate data={data} />;
}
