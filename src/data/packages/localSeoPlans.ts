import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";

export interface LocalSeoTier {
  id: "basic" | "premium" | "custom";
  name: string;
  pricePrefix?: string;
  price: string;
  billingCycle: string;
  shortDescription: string;
  highlights: string[];
  badge?: string;
  isPopular?: boolean;
  ctaLabel: string;
  ctaHref: string;
}

export interface LocalSeoComparisonRow {
  feature: string;
  basic: string;
  premium: string;
  custom: string;
}

export interface LocalSeoOverviewData {
  canonicalPath: string;
  metadata: Metadata;
  breadcrumb: BreadcrumbItem[];
  hero: {
    heading: string;
    subheading: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  packages: LocalSeoTier[];
  comparison: {
    heading: string;
    subtitle: string;
    rows: LocalSeoComparisonRow[];
  };
  importantConditions: {
    heading: string;
    subtitle: string;
    items: string[];
  };
  faq: {
    heading: string;
    intro: string;
    items: ServiceFaqItem[];
  };
  ctaSection: {
    heading: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
}

export const localSeoConditions: string[] = [
  "Local SEO focuses on improving visibility in relevant local search results and Google Maps.",
  "Google Business Profile access and ownership remain with the client.",
  "Business verification and approval depend on Google's policies.",
  "Rankings and Google Maps positions cannot be guaranteed.",
  "Review-related activities must follow Google's policies.",
  "Additional locations or extensive website development may require a separate agreement.",
];

export const localSeoOverviewData: LocalSeoOverviewData = {
  canonicalPath: "/packages/local-seo",
  metadata: {
    title: "Local SEO Packages | Google Maps & Local Search Optimization",
    description:
      "Improve your local search visibility and reach more nearby customers with our Basic, Premium, and Custom Local SEO Packages for Google Search and Google Maps.",
    alternates: {
      canonical: "/packages/local-seo",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Local SEO Packages" },
  ],
  hero: {
    heading: "Local SEO Packages",
    subheading: "Improve Your Local Search Visibility and Reach More Customers",
    description:
      "Help your business get discovered by nearby customers through effective local SEO strategies. Improve your visibility on Google Search and Google Maps, strengthen your local presence, and connect with customers searching for your services.",
    primaryCta: {
      label: "View Packages",
      href: "#pricing-packages",
    },
    secondaryCta: {
      label: "Contact Us",
      href: "/#request-quote",
    },
  },
  packages: [
    {
      id: "basic",
      name: "BASIC – Local SEO Starter",
      price: "₹2,999",
      billingCycle: "/month",
      shortDescription:
        "Essential Local SEO foundation for single-location businesses building Google Search and Maps visibility.",
      highlights: [
        "Basic Local SEO Audit & GBP Setup / Optimization",
        "Local Keyword Research (Up to 10 Keywords)",
        "NAP Consistency Check & Local Citation Audit",
        "Basic On-Page Local SEO & Monthly Report",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/local-seo/basic",
    },
    {
      id: "premium",
      name: "PREMIUM – Local SEO Growth",
      price: "₹5,999",
      billingCycle: "/month",
      shortDescription:
        "Comprehensive Local SEO growth with citations, GBP posts, schema markup, and location page optimization.",
      badge: "Most Popular",
      isPopular: true,
      highlights: [
        "Complete GBP Optimization & 8 GBP Posts / month",
        "Local Keyword Research (Up to 25 Keywords) & Schema",
        "Local Citation Building, Cleanup & Directory Submissions",
        "Review Guidance, Local Tracking & Detailed Monthly Report",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/local-seo/premium",
    },
    {
      id: "custom",
      name: "CUSTOM – Local SEO Advanced",
      pricePrefix: "Starting at",
      price: "₹11,999",
      billingCycle: "/month",
      shortDescription:
        "Scalable multi-location Local SEO with technical SEO, local link building, and customized reporting.",
      highlights: [
        "Multiple Location & Location-Specific Landing Page SEO",
        "Technical SEO, Advanced Schema & 12+ GBP Posts / month",
        "Local Link-Building Strategy & NAP Monitoring",
        "Google Maps Visibility, Conversion Tracking & Custom Reports",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/local-seo/custom",
    },
  ],
  comparison: {
    heading: "Package Comparison Table",
    subtitle:
      "Compare Google Business Profile optimization, local citations, schema, and tracking across Basic, Premium, and Custom.",
    rows: [
      {
        feature: "Google Business Profile",
        basic: "Basic",
        premium: "Advanced",
        custom: "Complete",
      },
      {
        feature: "Local Keywords",
        basic: "10",
        premium: "25",
        custom: "Customized",
      },
      {
        feature: "Local SEO Audit",
        basic: "Basic",
        premium: "Advanced",
        custom: "Advanced",
      },
      {
        feature: "Competitor Analysis",
        basic: "Basic",
        premium: "Detailed",
        custom: "Advanced",
      },
      {
        feature: "On-Page Local SEO",
        basic: "Basic",
        premium: "Complete",
        custom: "Advanced",
      },
      {
        feature: "Location Pages",
        basic: "No",
        premium: "Optimization",
        custom: "Multiple Locations",
      },
      {
        feature: "NAP Optimization",
        basic: "Yes",
        premium: "Yes",
        custom: "Ongoing",
      },
      {
        feature: "Citation Services",
        basic: "Audit",
        premium: "Building & Cleanup",
        custom: "Advanced",
      },
      {
        feature: "GBP Posts",
        basic: "Basic",
        premium: "8/month",
        custom: "12+/month",
      },
      {
        feature: "Review Guidance",
        basic: "Basic",
        premium: "Included",
        custom: "Advanced",
      },
      {
        feature: "Local Schema",
        basic: "Basic",
        premium: "Included",
        custom: "Advanced",
      },
      {
        feature: "Local Link Building",
        basic: "No",
        premium: "Research",
        custom: "Strategy",
      },
      {
        feature: "Ranking Tracking",
        basic: "Basic",
        premium: "Detailed",
        custom: "Advanced",
      },
      {
        feature: "Performance Report",
        basic: "Monthly",
        premium: "Detailed",
        custom: "Customized",
      },
    ],
  },
  importantConditions: {
    heading: "Important Conditions",
    subtitle:
      "Clear expectations for Local SEO, Google Business Profile verification, and search visibility.",
    items: localSeoConditions,
  },
  faq: {
    heading: "Frequently Asked Questions",
    intro:
      "Answers to common questions about our Local SEO Packages.",
    items: [
      {
        question: "What is Local SEO?",
        answer:
          "Local SEO is the process of optimizing your website, Google Business Profile, and local directory signals so nearby customers can find your business in local Google Search results and on Google Maps.",
      },
      {
        question: "How does Local SEO help my business?",
        answer:
          "It improves your visibility when local customers search for your products or services nearby, helping drive phone calls, direction requests, website visits, and store footfall.",
      },
      {
        question: "What is Google Business Profile optimization?",
        answer:
          "It involves optimizing your business name, address, phone number (NAP), categories, business description, services/products, photos, and regular Google Business Profile posts so your listing is complete and relevant.",
      },
      {
        question: "How can my business appear on Google Maps?",
        answer:
          "Appearing on Google Maps requires a verified Google Business Profile with accurate categories, consistent NAP citations across directories, local on-page signals, and genuine customer engagement.",
      },
      {
        question: "How many business locations can be optimized?",
        answer:
          "Basic and Premium focus on a single primary business location. Multiple location SEO optimization is supported in CUSTOM – Local SEO Advanced, or via a tailored quotation for additional locations.",
      },
      {
        question: "Do you help with customer reviews?",
        answer:
          "Yes. We provide review monitoring and response guidance in accordance with Google's review policies.",
      },
      {
        question: "How long does Local SEO take?",
        answer:
          "Google Business Profile updates and citation fixes take effect in the first few weeks, while stronger local search and Google Maps visibility typically builds over 2 to 4 months depending on local competition.",
      },
      {
        question: "Can you optimize an existing Google Business Profile?",
        answer:
          "Yes. Whether you are setting up a new listing or improving an existing verified profile, we audit and optimize it while keeping ownership with you.",
      },
      {
        question: "Do you guarantee Google rankings?",
        answer:
          "No. Rankings and Google Maps positions cannot be guaranteed because Google controls search algorithms and local ranking factors.",
      },
      {
        question: "Can I customize my Local SEO package?",
        answer:
          "Yes. Our CUSTOM – Local SEO Advanced plan (starting at ₹11,999/month) is designed for multi-location businesses and custom local growth requirements.",
      },
    ],
  },
  ctaSection: {
    heading: "Ready to Reach More Nearby Customers?",
    subtitle:
      "Choose Basic, Premium, or Custom Local SEO to strengthen your Google Search and Google Maps presence.",
    primaryCta: {
      label: "Get Started",
      href: "/#request-quote",
    },
    secondaryCta: {
      label: "Contact Us",
      href: "/#request-quote",
    },
  },
};
