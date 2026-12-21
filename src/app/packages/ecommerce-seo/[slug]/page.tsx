import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EcommerceSeoDetailTemplate } from "@/components/sections/package/EcommerceSeoDetailTemplate";
import {
  ecommerceSeoDetails,
  ecommerceSeoSlugs,
  type EcommerceSeoSlug,
} from "@/data/packages/ecommerceSeoDetails";

interface EcommerceSeoDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ecommerceSeoSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: EcommerceSeoDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = ecommerceSeoDetails[slug as EcommerceSeoSlug];
  if (!data) {
    return {};
  }
  return data.metadata;
}

export default async function EcommerceSeoDetailPage({
  params,
}: EcommerceSeoDetailPageProps) {
  const { slug } = await params;
  const data = ecommerceSeoDetails[slug as EcommerceSeoSlug];

  if (!data) {
    notFound();
  }

  return <EcommerceSeoDetailTemplate data={data} />;
}
