import { navigationData } from "@/data/navigation";
import { comprehensiveServicesData } from "@/data/homepage";
import type { ServicePageContent } from "@/types";
import { ecommerceSeoService } from "./ecommerce-seo";
import { appStoreOptimizationService } from "./app-store-optimization";
import { contentMarketingService } from "./content-marketing";
import { contentWritingService } from "./content-writing";
import { facebookMarketingService } from "./facebook-marketing";
import { googleAdsService } from "./google-ads";
import { instagramMarketingService } from "./instagram-marketing";
import { linkedinMarketingService } from "./linkedin-marketing";
import { linkBuildingService } from "./link-building";
import { metaAdsService } from "./meta-ads";
import { pinterestMarketingService } from "./pinterest-marketing";
import { ppcManagementService } from "./ppc-management";
import { prServices } from "./pr-services";
import { reputationManagementService } from "./reputation-management";
import { seoResellerService } from "./seo-reseller";
import { webDesignService } from "./web-design";

function formatTitleFromSlug(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function createServiceFromTemplate(
  slug: string,
  title: string,
  description?: string
): ServicePageContent {
  const cleanTitle = title.trim();
  const summary =
    description ??
    `Partner with Ranking By SEO for result-oriented ${cleanTitle} tailored to your business goals, target audience, and ROI targets.`;

  return {
    ...ecommerceSeoService,
    slug,
    canonicalPath: `/services/${slug}`,
    metadata: {
      title: `${cleanTitle} | Ranking By SEO`,
      description: summary,
      openGraph: {
        title: `${cleanTitle} | Ranking By SEO`,
        description: summary,
        type: "website",
      },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Digital Marketing Services", href: "/services" },
      { label: "SEO Services", href: "/services/seo" },
      { label: cleanTitle },
    ],
    hero: {
      ...ecommerceSeoService.hero,
      h1: `Best ${cleanTitle} to Grow Your Business`,
      intro: summary,
    },
    featuresGrid: {
      ...ecommerceSeoService.featuresGrid,
      heading: `What should a ${cleanTitle} partner provide?`,
    },
    caseStudies: {
      ...ecommerceSeoService.caseStudies,
      heading: `${cleanTitle} Case Studies`,
    },
  };
}

function collectAllServiceDefinitions(): ServicePageContent[] {
  const bySlug = new Map<string, ServicePageContent>();
  bySlug.set(ecommerceSeoService.slug, ecommerceSeoService);
  bySlug.set(appStoreOptimizationService.slug, appStoreOptimizationService);
  bySlug.set(contentMarketingService.slug, contentMarketingService);
  bySlug.set(contentWritingService.slug, contentWritingService);
  bySlug.set(prServices.slug, prServices);
  bySlug.set(facebookMarketingService.slug, facebookMarketingService);
  bySlug.set(googleAdsService.slug, googleAdsService);
  bySlug.set(instagramMarketingService.slug, instagramMarketingService);
  bySlug.set(linkedinMarketingService.slug, linkedinMarketingService);
  bySlug.set(linkBuildingService.slug, linkBuildingService);
  bySlug.set(metaAdsService.slug, metaAdsService);
  bySlug.set(pinterestMarketingService.slug, pinterestMarketingService);
  bySlug.set(ppcManagementService.slug, ppcManagementService);
  bySlug.set(reputationManagementService.slug, reputationManagementService);
  bySlug.set(seoResellerService.slug, seoResellerService);
  bySlug.set(webDesignService.slug, webDesignService);

  const registerHref = (href: string, label: string, desc?: string) => {
    if (!href.startsWith("/services/")) return;
    const slug = href.replace("/services/", "").split("/")[0];
    if (!slug || bySlug.has(slug)) return;
    bySlug.set(slug, createServiceFromTemplate(slug, label, desc));
  };

  // Register from homepage comprehensive services
  for (const item of comprehensiveServicesData.items) {
    registerHref(item.slug, item.title, item.shortDescription);
  }

  // Register from navigation Services dropdown & flyouts
  const servicesNav = navigationData.mainNav.find((n) => n.id === "services");
  for (const item of servicesNav?.items ?? []) {
    registerHref(item.href, item.label);
    for (const child of item.children ?? []) {
      registerHref(child.href, child.label);
    }
  }

  // Register from footer SEO Services column
  const seoFooter = navigationData.footerColumns.find(
    (c) => c.title === "SEO Services"
  );
  for (const link of seoFooter?.links ?? []) {
    registerHref(link.href, link.label);
  }

  // Also ensure /services/seo and /services/digital-marketing exist
  if (!bySlug.has("seo")) {
    bySlug.set("seo", createServiceFromTemplate("seo", "SEO Services"));
  }
  if (!bySlug.has("digital-marketing")) {
    bySlug.set(
      "digital-marketing",
      createServiceFromTemplate("digital-marketing", "Digital Marketing Services")
    );
  }

  return Array.from(bySlug.values());
}

export const allServices: ServicePageContent[] = collectAllServiceDefinitions();

export function getServiceBySlug(slug: string): ServicePageContent | undefined {
  const found = allServices.find((service) => service.slug === slug);
  if (found) return found;

  // Fallback for any valid-looking service slug so dynamic navigation never 404s
  if (slug && /^[a-z0-9-]+$/.test(slug)) {
    return createServiceFromTemplate(slug, formatTitleFromSlug(slug));
  }
  return undefined;
}
