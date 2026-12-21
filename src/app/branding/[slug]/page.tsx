import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BrandingPackageDetailTemplate } from "@/components/sections/branding/BrandingPackageDetailTemplate";
import {
  brandingPackageDetails,
  brandingPackageSlugs,
  type BrandingPackageSlug,
} from "@/data/brandingDetails";

interface BrandingDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return brandingPackageSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BrandingDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = brandingPackageDetails[slug as BrandingPackageSlug];
  if (!data) {
    return {};
  }
  return data.metadata;
}

export default async function BrandingPackageDetailPage({
  params,
}: BrandingDetailPageProps) {
  const { slug } = await params;
  const data = brandingPackageDetails[slug as BrandingPackageSlug];

  if (!data) {
    notFound();
  }

  return <BrandingPackageDetailTemplate data={data} />;
}
