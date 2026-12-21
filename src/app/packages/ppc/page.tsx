import type { Metadata } from "next";
import { PackagePageTemplate } from "@/components/sections/package/PackagePageTemplate";
import { ppcPackagesData } from "@/data/packages/ppc";

export const metadata: Metadata = ppcPackagesData.metadata;

export default function PpcPackagesPage() {
  return <PackagePageTemplate data={ppcPackagesData} />;
}
