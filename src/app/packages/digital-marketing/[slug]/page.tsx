import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DigitalMarketingDetailTemplate } from "@/components/sections/package/DigitalMarketingDetailTemplate";
import {
  digitalMarketingDetails,
  digitalMarketingSlugs,
  type DigitalMarketingSlug,
} from "@/data/packages/digitalMarketingDetails";

interface DigitalMarketingDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return digitalMarketingSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: DigitalMarketingDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = digitalMarketingDetails[slug as DigitalMarketingSlug];
  if (!data) {
    return {};
  }
  return data.metadata;
}

export default async function DigitalMarketingDetailPage({
  params,
}: DigitalMarketingDetailPageProps) {
  const { slug } = await params;
  const data = digitalMarketingDetails[slug as DigitalMarketingSlug];

  if (!data) {
    notFound();
  }

  return <DigitalMarketingDetailTemplate data={data} />;
}
