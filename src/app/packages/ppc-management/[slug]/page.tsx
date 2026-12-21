import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PpcManagementDetailTemplate } from "@/components/sections/package/PpcManagementDetailTemplate";
import {
  ppcManagementDetails,
  ppcManagementSlugs,
  type PpcManagementSlug,
} from "@/data/packages/ppcManagementDetails";

interface PpcManagementDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ppcManagementSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PpcManagementDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = ppcManagementDetails[slug as PpcManagementSlug];
  if (!data) {
    return {};
  }
  return data.metadata;
}

export default async function PpcManagementDetailPage({
  params,
}: PpcManagementDetailPageProps) {
  const { slug } = await params;
  const data = ppcManagementDetails[slug as PpcManagementSlug];

  if (!data) {
    notFound();
  }

  return <PpcManagementDetailTemplate data={data} />;
}
