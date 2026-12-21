import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";

export interface PpcManagementTier {
  id: "basic" | "premium" | "custom";
  name: string;
  pricePrefix?: string;
  price: string;
  billingCycle: string;
  priceNote?: string;
  shortDescription: string;
  targetAudience: string;
  badge?: string;
  isPopular?: boolean;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface PpcComparisonRow {
  feature: string;
  basic: string;
  premium: string;
  custom: string;
}

export interface PpcManagementOverviewData {
  canonicalPath: string;
  metadata: Metadata;
  breadcrumb: BreadcrumbItem[];
  hero: {
    heading: string;
    subtitle: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  packages: PpcManagementTier[];
  comparison: {
    heading: string;
    subtitle: string;
    rows: PpcComparisonRow[];
  };
  importantTerms: {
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

export const ppcImportantTerms: string[] = [
  "Google Ads advertising spend is separate from the PPC management package price.",
  "The client pays the advertising budget directly to Google through their advertising account.",
  "PPC management fees cover campaign planning, setup, monitoring, and optimization.",
  "Actual clicks, leads, conversions, and advertising costs depend on the market, competition, targeting, and campaign performance.",
  "No guaranteed number of clicks, leads, sales, or ROAS is promised.",
  "Landing page development is not included unless separately agreed.",
  "Video production and professional ad shooting are not included unless agreed separately.",
  "Additional campaigns and advertising platforms may require a customized quotation.",
  "Clients retain ownership and administrative access to their Google Ads accounts.",
];

export const ppcManagementOverviewData: PpcManagementOverviewData = {
  canonicalPath: "/packages/ppc-management",
  metadata: {
    title: "PPC Management Packages | Google Ads Campaign Management",
    description:
      "Drive targeted traffic, generate quality leads, and maximize your advertising performance with our Basic, Premium, and Custom Google Ads PPC Management packages.",
    alternates: {
      canonical: "/packages/ppc-management",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "PPC Management Packages" },
  ],
  hero: {
    heading: "PPC Management Packages",
    subtitle:
      "Drive Targeted Traffic, Generate Quality Leads, and Maximize Your Advertising Performance.",
    description:
      "Reach the right audience at the right time with professionally managed PPC campaigns. Our advertising strategies help businesses improve visibility, attract potential customers, and make better use of their advertising budgets.",
    primaryCta: {
      label: "View Packages",
      href: "#pricing-packages",
    },
    secondaryCta: {
      label: "Request a Quote",
      href: "/#contact-quote",
    },
  },
  packages: [
    {
      id: "basic",
      name: "Basic – PPC Starter",
      price: "₹3,999",
      billingCycle: "/ Month",
      shortDescription:
        "Start advertising your business with professionally managed Google Search campaigns.",
      targetAudience:
        "Small businesses and startups looking to start advertising through Google Ads.",
      highlights: [
        "1 Google Search Ads Campaign & Location Targeting",
        "Up to 10 Relevant Keywords & Negative Keyword Setup",
        "Up to 3 Search Ad Variations & Ad Extensions",
        "Weekly Monitoring, Basic Conversion Tracking & Monthly Report",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/ppc-management/basic",
    },
    {
      id: "premium",
      name: "Premium – PPC Growth",
      price: "₹7,999",
      billingCycle: "/ Month",
      shortDescription:
        "Improve campaign performance and generate more business opportunities with advanced PPC management.",
      targetAudience:
        "Businesses looking to generate more leads, improve campaign performance, and expand their paid advertising activities.",
      badge: "Most Popular",
      isPopular: true,
      highlights: [
        "Up to 2 Search Ads Campaigns + 1 Google Display Ads Campaign",
        "Up to 25 Keywords, Competitor Research & Negative Strategy",
        "Up to 8 Search Ad Variations & A/B Ad Copy Testing",
        "GA4 + GTM Conversion Tracking & 2–3x Weekly Monitoring",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/ppc-management/premium",
    },
    {
      id: "custom",
      name: "Custom – PPC Performance Pro",
      pricePrefix: "Starting at",
      price: "₹14,999",
      billingCycle: "/ Month",
      priceNote: "Final quotation depends on campaign scope and ad volume.",
      shortDescription:
        "Advanced advertising strategies and customized campaign management for growing businesses.",
      targetAudience:
        "Established businesses and enterprises requiring comprehensive paid advertising strategies and multi-campaign management.",
      highlights: [
        "Multiple Search, Display, YouTube, Remarketing & Performance Max",
        "Comprehensive Keyword Research & Competitor Ad Analysis",
        "Enhanced Conversion Tracking, GA4, GTM & ROAS Analysis",
        "Dedicated Account Manager & Regular Strategy Meetings",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/ppc-management/custom",
    },
  ],
  comparison: {
    heading: "PPC Comparison Table",
    subtitle:
      "Compare Google Ads campaign scope, keyword depth, tracking, and monitoring across our three PPC plans.",
    rows: [
      {
        feature: "Google Search Ads",
        basic: "1",
        premium: "2",
        custom: "Multiple",
      },
      {
        feature: "Display Ads",
        basic: "Not Included",
        premium: "1 Campaign",
        custom: "Available",
      },
      {
        feature: "YouTube Ads",
        basic: "Not Included",
        premium: "Not Included",
        custom: "Available",
      },
      {
        feature: "Keyword Research",
        basic: "10",
        premium: "25",
        custom: "Custom",
      },
      {
        feature: "Ad Variations",
        basic: "3",
        premium: "8",
        custom: "Custom",
      },
      {
        feature: "Negative Keywords",
        basic: "Basic",
        premium: "Advanced",
        custom: "Advanced",
      },
      {
        feature: "Conversion Tracking",
        basic: "Basic",
        premium: "Advanced",
        custom: "Custom",
      },
      {
        feature: "Remarketing",
        basic: "Not Included",
        premium: "Basic",
        custom: "Advanced",
      },
      {
        feature: "Campaign Monitoring",
        basic: "Weekly",
        premium: "2–3 Times/Week",
        custom: "Regular",
      },
      {
        feature: "Reporting",
        basic: "Monthly",
        premium: "Detailed Monthly",
        custom: "Advanced",
      },
    ],
  },
  importantTerms: {
    heading: "Important PPC Terms & Conditions",
    subtitle:
      "Clear expectations around ad spend billing, account ownership, and campaign performance.",
    items: ppcImportantTerms,
  },
  faq: {
    heading: "Frequently Asked Questions",
    intro:
      "Answers to common questions about our Google Ads PPC Management packages.",
    items: [
      {
        question: "What is PPC advertising?",
        answer:
          "Pay-Per-Click (PPC) advertising is a digital advertising model where you pay only when a user clicks on your ad. With Google Ads, your business appears in front of people actively searching for your products or services.",
      },
      {
        question: "What is included in PPC Management?",
        answer:
          "Our PPC Management packages cover Google Ads account setup or auditing, keyword and negative keyword research, ad copywriting and extensions, bid and budget optimization, conversion tracking, and performance reporting.",
      },
      {
        question: "Which advertising platforms do you manage?",
        answer:
          "These packages focus exclusively on Google Ads, including Google Search Ads, Google Display Ads, YouTube Ads, Remarketing, and Performance Max (where suitable).",
      },
      {
        question: "Is Google Ads budget included in the package?",
        answer:
          "No. Your Google Ads media spend is separate from the monthly management fee and is paid directly by you to Google through your own Google Ads account.",
      },
      {
        question: "What is the difference between Basic and Premium?",
        answer:
          "Basic – PPC Starter (₹3,999/month) includes 1 Google Search campaign, up to 10 keywords, 3 ad variations, weekly monitoring, and basic conversion tracking. Premium – Growth (₹7,999/month) expands to 2 Search campaigns plus 1 Display campaign, 25 keywords, 8 ad variations with A/B testing, GA4 + GTM conversion tracking, and monitoring 2–3 times per week.",
      },
      {
        question: "How do you select keywords for campaigns?",
        answer:
          "We research high-intent search queries based on your products, services, target locations, and competitor ads, while building negative keyword lists to filter out irrelevant clicks.",
      },
      {
        question: "Do you provide conversion tracking?",
        answer:
          "Yes. Basic includes foundational conversion tracking setup, Premium adds Google Analytics 4 and Google Tag Manager lead tracking, and Custom includes enhanced and e-commerce conversion tracking where applicable.",
      },
      {
        question: "How often are campaigns optimized?",
        answer:
          "Basic campaigns are monitored and refined weekly. Premium campaigns are monitored 2–3 times per week, and Custom – PPC Performance Pro receives regular ongoing optimization.",
      },
      {
        question: "Do you guarantee leads or sales?",
        answer:
          "No. Actual clicks, leads, conversions, and advertising costs depend on market competition, search demand, landing page experience, and ad budget. We never promise guaranteed clicks, leads, sales, or ROAS.",
      },
      {
        question: "Can I upgrade my PPC package?",
        answer:
          "Yes. You can upgrade from Basic to Premium or transition to a Custom – PPC Performance Pro strategy as your ad spend and campaign goals grow.",
      },
      {
        question: "Can I request a customized PPC strategy?",
        answer:
          "Yes. Our Custom – PPC Performance Pro plan (starting at ₹14,999/month) is tailored around multi-campaign Google Search, Display, YouTube, Remarketing, and Performance Max requirements.",
      },
    ],
  },
  ctaSection: {
    heading: "Ready to Scale Your Google Ads Performance?",
    subtitle:
      "Select Basic, Premium, or request a custom PPC strategy tailored to your target market and budget.",
    primaryCta: {
      label: "Get Started",
      href: "/#contact-quote",
    },
    secondaryCta: {
      label: "Request a Quote",
      href: "/#contact-quote",
    },
  },
};
