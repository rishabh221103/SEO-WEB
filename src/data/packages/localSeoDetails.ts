import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";
import { localSeoConditions } from "./localSeoPlans";

export type LocalSeoSlug = "basic" | "premium" | "custom";

export interface LocalSeoSectionBlock {
  id: string;
  title: string;
  subtitle?: string;
  items: {
    title: string;
    description: string;
  }[];
}

export interface LocalSeoDetailData {
  slug: LocalSeoSlug;
  canonicalPath: string;
  metadata: Metadata;
  breadcrumb: BreadcrumbItem[];
  overview: {
    badge?: string;
    packageLabel: string;
    title: string;
    pricePrefix?: string;
    price: string;
    billingCycle: string;
    description: string;
    highlights: string[];
  };
  includedServices: string[];
  gbpSection: LocalSeoSectionBlock;
  keywordSection: LocalSeoSectionBlock;
  onPageTechnicalSection: LocalSeoSectionBlock;
  citationsNapSection: LocalSeoSectionBlock;
  trackingReportingSection: LocalSeoSectionBlock;
  importantConditions: string[];
  faq: ServiceFaqItem[];
  cta: {
    heading: string;
    subtitle: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}

export const localSeoDetails: Record<LocalSeoSlug, LocalSeoDetailData> = {
  basic: {
    slug: "basic",
    canonicalPath: "/packages/local-seo/basic",
    metadata: {
      title: "BASIC – Local SEO Starter (₹2,999/mo) | Local SEO Packages",
      description:
        "Essential Local SEO foundation: basic Local SEO audit, Google Business Profile optimization, up to 10 local keywords, NAP consistency check, and monthly reporting.",
      alternates: { canonical: "/packages/local-seo/basic" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Local SEO Packages", href: "/packages/local-seo" },
      { label: "BASIC – Local SEO Starter" },
    ],
    overview: {
      packageLabel: "Basic Package",
      title: "BASIC – Local SEO Starter",
      price: "₹2,999",
      billingCycle: "/month",
      description:
        "Built for local businesses and startups looking to establish an accurate Google Business Profile, clean NAP consistency, and foundational local search presence.",
      highlights: [
        "Basic Local SEO Audit & GBP Setup / Basic Optimization",
        "Local Keyword Research (Up to 10 Keywords)",
        "NAP Consistency Check & Local Citation Audit",
        "Basic On-Page Local SEO & Monthly Performance Report",
      ],
    },
    includedServices: [
      "Basic Local SEO audit",
      "Google Business Profile setup or basic optimization",
      "Business name, address, and phone number optimization",
      "Local keyword research (up to 10 keywords)",
      "Google Business Profile category optimization",
      "Business description optimization",
      "Service and product listing optimization",
      "Basic on-page Local SEO",
      "NAP consistency check",
      "Local citation audit",
      "Basic competitor analysis",
      "Monthly local SEO performance report",
    ],
    gbpSection: {
      id: "gbp-services",
      title: "Google Business Profile Services",
      subtitle:
        "Make your business listing accurate, complete, and aligned with what nearby customers search for.",
      items: [
        {
          title: "Google Business Profile Setup or Basic Optimization",
          description:
            "Set up a new profile or refine your existing Google Business Profile details (subject to Google verification).",
        },
        {
          title: "GBP Category & Business Description Optimization",
          description:
            "Select accurate primary and secondary categories and write a clear, locally relevant business description.",
        },
        {
          title: "Service and Product Listing Optimization",
          description:
            "Structure your core services and products inside your profile so customers see what you offer immediately.",
        },
      ],
    },
    keywordSection: {
      id: "local-keyword-research",
      title: "Local Keyword Research",
      items: [
        {
          title: "Local Keyword Research (Up to 10 Keywords)",
          description:
            "Identify up to 10 city- and neighborhood-targeted search terms customers use to find services like yours.",
        },
        {
          title: "Basic Competitor Analysis",
          description:
            "Review key local competitors to understand category choices and local search positioning.",
        },
      ],
    },
    onPageTechnicalSection: {
      id: "on-page-technical-seo",
      title: "On-Page and Technical SEO",
      items: [
        {
          title: "Basic Local SEO Audit",
          description:
            "Audit your website's foundational local signals, metadata, and contact page clarity.",
        },
        {
          title: "Basic On-Page Local SEO",
          description:
            "Align key page titles, headings, and location mentions with your target local keywords.",
        },
      ],
    },
    citationsNapSection: {
      id: "citations-nap",
      title: "Local Citations and NAP Optimization",
      items: [
        {
          title: "Business Name, Address & Phone Optimization",
          description:
            "Standardize your exact business name, street address, and phone number format.",
        },
        {
          title: "NAP Consistency Check",
          description:
            "Check key online listings for mismatched addresses or phone numbers.",
        },
        {
          title: "Local Citation Audit",
          description:
            "Audit existing business directory listings to identify missing or inconsistent citations.",
        },
      ],
    },
    trackingReportingSection: {
      id: "ranking-tracking-reporting",
      title: "Local Ranking and Performance Tracking",
      items: [
        {
          title: "Monthly Local SEO Performance Report",
          description:
            "Monthly summary covering local keyword progress, profile activity, and completed optimizations.",
        },
      ],
    },
    importantConditions: localSeoConditions,
    faq: [
      {
        question: "Who is BASIC – Local SEO Starter designed for?",
        answer:
          "It is ideal for single-location local businesses, clinics, shops, and service providers starting their Google Business Profile and local search optimization.",
      },
      {
        question: "Do I keep ownership of my Google Business Profile?",
        answer:
          "Yes. Google Business Profile access and ownership always remain with you.",
      },
      {
        question: "Can I upgrade to PREMIUM – Local SEO Growth later?",
        answer:
          "Yes, you can upgrade anytime to add 25 local keywords, citation building & cleanup, 8 GBP posts/month, local schema, and location page optimization.",
      },
    ],
    cta: {
      heading: "Start Improving Your Local Visibility",
      subtitle:
        "Get started with BASIC – Local SEO Starter (₹2,999/month) or contact our team.",
      primaryLabel: "Get Started",
      primaryHref: "/#contact-quote",
      secondaryLabel: "Contact Us",
      secondaryHref: "/#contact-quote",
    },
  },

  premium: {
    slug: "premium",
    canonicalPath: "/packages/local-seo/premium",
    metadata: {
      title: "PREMIUM – Local SEO Growth (₹5,999/mo) | Local SEO Packages",
      description:
        "Complete Local SEO growth: up to 25 local keywords, 8 GBP posts/month, citation building & cleanup, location page optimization, local schema, and detailed reporting.",
      alternates: { canonical: "/packages/local-seo/premium" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Local SEO Packages", href: "/packages/local-seo" },
      { label: "PREMIUM – Local SEO Growth" },
    ],
    overview: {
      badge: "Most Popular",
      packageLabel: "Premium Package",
      title: "PREMIUM – Local SEO Growth",
      price: "₹5,999",
      billingCycle: "/month",
      description:
        "Designed for growing local businesses that want stronger Google Search and Maps visibility through active GBP posting, citation building, local schema, and location page optimization.",
      highlights: [
        "Complete GBP Optimization + 8 GBP Posts / month & Photo Optimization",
        "Local Keyword Research (Up to 25 Keywords) & Competitor Analysis",
        "Local Citation Building, Cleanup & Directory Submissions",
        "Local Schema Markup, Review Guidance & Detailed Monthly Report",
      ],
    },
    includedServices: [
      "Complete Google Business Profile optimization",
      "Local keyword research (up to 25 keywords)",
      "Detailed Local SEO audit",
      "Competitor analysis",
      "On-page Local SEO optimization",
      "Location-based landing page optimization",
      "NAP consistency management",
      "Local citation building and cleanup",
      "Business directory submissions",
      "Google Business Profile posts (8 per month)",
      "Google Business Profile photo optimization",
      "Review monitoring and response guidance",
      "Local schema markup implementation",
      "Internal linking optimization",
      "Local backlink opportunity research",
      "Local ranking and performance tracking",
      "Detailed monthly SEO report",
    ],
    gbpSection: {
      id: "gbp-services",
      title: "Google Business Profile Services",
      subtitle:
        "Keep your Google Business Profile active, visually compelling, and aligned with Google's policies.",
      items: [
        {
          title: "Complete Google Business Profile Optimization",
          description:
            "Full optimization of categories, attributes, service areas, descriptions, and business details.",
        },
        {
          title: "Google Business Profile Posts (8 per Month)",
          description:
            "Publish 8 monthly updates, offers, or service highlights directly on your Google Business Profile.",
        },
        {
          title: "GBP Photo Optimization & Review Guidance",
          description:
            "Optimize profile photos and provide review monitoring and policy-compliant response guidance.",
        },
      ],
    },
    keywordSection: {
      id: "local-keyword-research",
      title: "Local Keyword Research",
      items: [
        {
          title: "Local Keyword Research (Up to 25 Keywords)",
          description:
            "Target up to 25 high-intent local search terms across your core services and target areas.",
        },
        {
          title: "Competitor Analysis & Local Backlink Research",
          description:
            "Analyze local competitors' profiles and research relevant local backlink opportunities.",
        },
      ],
    },
    onPageTechnicalSection: {
      id: "on-page-technical-seo",
      title: "On-Page and Technical SEO",
      items: [
        {
          title: "Detailed Local SEO Audit & On-Page Optimization",
          description:
            "Audit and optimize metadata, headings, and local content relevance across your site.",
        },
        {
          title: "Location-Based Landing Page & Internal Linking Optimization",
          description:
            "Optimize your location landing page and strengthen internal links between service and location pages.",
        },
        {
          title: "Local Schema Markup Implementation",
          description:
            "Implement structured LocalBusiness schema to help search engines parse your business details.",
        },
      ],
    },
    citationsNapSection: {
      id: "citations-nap",
      title: "Local Citations and NAP Optimization",
      items: [
        {
          title: "NAP Consistency Management",
          description:
            "Maintain consistent business name, address, and phone details across directories.",
        },
        {
          title: "Local Citation Building, Cleanup & Directory Submissions",
          description:
            "Fix inaccurate legacy listings and submit your business to trusted local directories.",
        },
      ],
    },
    trackingReportingSection: {
      id: "ranking-tracking-reporting",
      title: "Local Ranking and Performance Tracking",
      items: [
        {
          title: "Local Ranking & Performance Tracking",
          description:
            "Track local keyword visibility and Google Business Profile engagement trends.",
        },
        {
          title: "Detailed Monthly SEO Report",
          description:
            "Comprehensive monthly breakdown of local rankings, citations, GBP posts, and next-month actions.",
        },
      ],
    },
    importantConditions: localSeoConditions,
    faq: [
      {
        question: "Why is PREMIUM – Local SEO Growth the most popular package?",
        answer:
          "It combines 25 local keywords, 8 monthly Google Business Profile posts, citation building and cleanup, local schema markup, review guidance, and location landing page optimization.",
      },
      {
        question: "Do you handle customer review responses?",
        answer:
          "We provide review monitoring and response guidance in line with Google's policies.",
      },
      {
        question: "Are website redesigns included in location page optimization?",
        answer:
          "Location-based landing page optimization covers on-page SEO and content structure; extensive website development may require a separate agreement.",
      },
    ],
    cta: {
      heading: "Grow Your Local Search Presence with Premium",
      subtitle:
        "Choose PREMIUM – Local SEO Growth (₹5,999/month) or contact us to get started.",
      primaryLabel: "Get Started",
      primaryHref: "/#contact-quote",
      secondaryLabel: "Contact Us",
      secondaryHref: "/#contact-quote",
    },
  },

  custom: {
    slug: "custom",
    canonicalPath: "/packages/local-seo/custom",
    metadata: {
      title: "CUSTOM – Local SEO Advanced (Starting at ₹11,999/mo) | Local SEO",
      description:
        "Advanced Local SEO for multi-location and competitive businesses: multiple location optimization, technical SEO, local link building, 12+ GBP posts/month, and custom reporting.",
      alternates: { canonical: "/packages/local-seo/custom" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Local SEO Packages", href: "/packages/local-seo" },
      { label: "CUSTOM – Local SEO Advanced" },
    ],
    overview: {
      packageLabel: "Custom Package",
      title: "CUSTOM – Local SEO Advanced",
      pricePrefix: "Starting at",
      price: "₹11,999",
      billingCycle: "/month",
      description:
        "Tailored for multi-location businesses, franchises, and competitive local markets requiring advanced technical SEO, local link building, and multi-location tracking.",
      highlights: [
        "Multiple Location SEO & Location-Specific Landing Pages",
        "Technical SEO, Advanced Local Schema & Local Content Optimization",
        "Local Link-Building Strategy & 12+ GBP Posts / month",
        "Google Maps Visibility, Conversion Tracking & Custom Reports",
      ],
    },
    includedServices: [
      "Advanced Local SEO strategy",
      "Complete Google Business Profile optimization",
      "Advanced local keyword research",
      "Multiple location SEO optimization",
      "Location-specific landing page optimization",
      "Advanced competitor analysis",
      "Technical SEO optimization",
      "Advanced local schema markup",
      "Local citation building and management",
      "NAP consistency monitoring",
      "Google Business Profile posts (12+ per month)",
      "Review monitoring and reputation guidance",
      "Local link-building strategy",
      "Local content optimization",
      "Google Maps visibility tracking",
      "Local ranking tracking across target locations",
      "Conversion tracking setup",
      "Customized performance reports",
    ],
    gbpSection: {
      id: "gbp-services",
      title: "Google Business Profile Services",
      subtitle:
        "High-frequency profile activity and reputation guidance across one or multiple locations.",
      items: [
        {
          title: "Complete Google Business Profile Optimization",
          description:
            "Comprehensive optimization of single or multi-location profiles for maximum local relevance.",
        },
        {
          title: "Google Business Profile Posts (12+ per Month)",
          description:
            "Frequent posts highlighting regional offers, updates, and local services.",
        },
        {
          title: "Review Monitoring & Reputation Guidance",
          description:
            "Ongoing review monitoring and policy-compliant guidance to strengthen customer trust.",
        },
      ],
    },
    keywordSection: {
      id: "local-keyword-research",
      title: "Local Keyword Research",
      items: [
        {
          title: "Advanced Local Keyword Research",
          description:
            "Map city, neighborhood, and service-modifier keywords across all target locations.",
        },
        {
          title: "Advanced Competitor Analysis & Local Link Building",
          description:
            "Deep competitive benchmarking paired with a targeted local link-building strategy.",
        },
      ],
    },
    onPageTechnicalSection: {
      id: "on-page-technical-seo",
      title: "On-Page and Technical SEO",
      items: [
        {
          title: "Multiple Location & Location-Specific Landing Pages",
          description:
            "Optimize dedicated pages for each target city or branch to capture localized search intent.",
        },
        {
          title: "Technical SEO & Advanced Local Schema Markup",
          description:
            "Address technical crawlability, Core Web Vitals signals, and multi-location structured data.",
        },
        {
          title: "Local Content Optimization",
          description:
            "Tailor page copy and local relevance signals to each regional audience.",
        },
      ],
    },
    citationsNapSection: {
      id: "citations-nap",
      title: "Local Citations and NAP Optimization",
      items: [
        {
          title: "Local Citation Building and Management",
          description:
            "Build and maintain accurate citations across high-value national and regional directories.",
        },
        {
          title: "NAP Consistency Monitoring",
          description:
            "Ongoing monitoring to catch and resolve directory inconsistencies quickly.",
        },
      ],
    },
    trackingReportingSection: {
      id: "ranking-tracking-reporting",
      title: "Local Ranking and Performance Tracking",
      items: [
        {
          title: "Google Maps Visibility & Multi-Location Ranking Tracking",
          description:
            "Monitor Google Maps visibility and keyword positions across all target locations.",
        },
        {
          title: "Conversion Tracking Setup & Customized Reports",
          description:
            "Track calls, direction clicks, and form conversions with tailored monthly performance reports.",
        },
      ],
    },
    importantConditions: localSeoConditions,
    faq: [
      {
        question: "Can CUSTOM – Local SEO Advanced cover multiple locations?",
        answer:
          "Yes. Multiple location SEO optimization and location-specific landing page optimization are core components of CUSTOM – Local SEO Advanced.",
      },
      {
        question: "What determines the final price above ₹11,999/month?",
        answer:
          "Final pricing depends on the number of business locations, target cities, competitive intensity, and any extensive website development requirements.",
      },
      {
        question: "Do you track Google Maps visibility and conversions?",
        answer:
          "Yes. Google Maps visibility tracking, multi-location ranking tracking, and conversion tracking setup are all included.",
      },
    ],
    cta: {
      heading: "Scale Across Multiple Locations with Local SEO Advanced",
      subtitle:
        "Starting at ₹11,999/month. Contact our team for a customized multi-location Local SEO proposal.",
      primaryLabel: "Get Started",
      primaryHref: "/#contact-quote",
      secondaryLabel: "Contact Us",
      secondaryHref: "/#contact-quote",
    },
  },
};

export const localSeoSlugs: LocalSeoSlug[] = ["basic", "premium", "custom"];
