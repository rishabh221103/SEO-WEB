import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/service/ServicePageTemplate";
import { ecommerceSeoService } from "@/data/services/ecommerce-seo";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  ...ecommerceSeoService.metadata,
  alternates: {
    canonical: `${siteConfig.url}${ecommerceSeoService.canonicalPath}`,
  },
};

export default function EcommerceSeoServicesPage() {
  return <ServicePageTemplate service={ecommerceSeoService} />;
}
