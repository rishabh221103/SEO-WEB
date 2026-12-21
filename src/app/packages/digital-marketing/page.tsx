import type { Metadata } from "next";
import { PackagePageTemplate } from "@/components/sections/package/PackagePageTemplate";
import { digitalMarketingPackagesData } from "@/data/packages/digital-marketing";

export const metadata: Metadata = digitalMarketingPackagesData.metadata;

export default function DigitalMarketingPackagesPage() {
  return <PackagePageTemplate data={digitalMarketingPackagesData} />;
}
