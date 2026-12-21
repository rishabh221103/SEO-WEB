import type { Metadata } from "next";
import { PackagePageTemplate } from "@/components/sections/package/PackagePageTemplate";
import { affordableSeoPackagesData } from "@/data/packages/seo";

export const metadata: Metadata = affordableSeoPackagesData.metadata;

export default function AffordableSeoPackagesPage() {
  return <PackagePageTemplate data={affordableSeoPackagesData} />;
}
