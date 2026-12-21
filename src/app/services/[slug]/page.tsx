import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageTemplate } from "@/components/sections/service/ServicePageTemplate";
import { WebDesignExpandedSections } from "@/components/sections/service/WebDesignExpandedSections";
import { allServices, getServiceBySlug } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";

interface ServiceRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return allServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {};
  }

  return {
    ...service.metadata,
    alternates: {
      canonical: `${siteConfig.url}${service.canonicalPath}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: ServiceRouteProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <ServicePageTemplate service={service}>
      {service.slug === "web-design" && <WebDesignExpandedSections />}
    </ServicePageTemplate>
  );
}
