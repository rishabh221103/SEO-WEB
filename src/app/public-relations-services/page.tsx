import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/service/ServicePageTemplate";
import { prServices } from "@/data/services/pr-services";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  ...prServices.metadata,
  alternates: {
    canonical: `${siteConfig.url}/public-relations-services`,
  },
};

export default function PublicRelationsServicesPage() {
  return <ServicePageTemplate service={prServices} />;
}
