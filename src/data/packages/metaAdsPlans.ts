import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";

export interface MetaAdsTier {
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

export interface MetaAdsComparisonRow {
  feature: string;
  basic: string;
  premium: string;
  custom: string;
}

export interface MetaAdsOverviewData {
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
  advertisingBudgetNote: {
    label: string;
    text: string;
  };
  packages: MetaAdsTier[];
  comparison: {
    heading: string;
    subtitle: string;
    rows: MetaAdsComparisonRow[];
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

export const metaAdsConditions: string[] = [
  "Package prices represent campaign management fees only.",
  "Advertising budget is not included in package prices.",
  "Clients pay advertising spend directly to Meta through their own advertising accounts.",
  "The client retains ownership and administrative access to their Meta Business account and ad account.",
  "Ad approvals are subject to Meta advertising policies.",
  "Advertising performance depends on budget, competition, audience, creatives, landing pages, and other factors.",
  "Leads, sales, clicks, and ROAS cannot be guaranteed.",
  "Landing page development, professional photoshoots, and video production are not included unless separately agreed.",
  "Creative quantities and campaign limits depend on the selected package.",
];

export const metaAdsOverviewData: MetaAdsOverviewData = {
  canonicalPath: "/packages/meta-ads",
  metadata: {
    title: "Meta Ads Packages | Facebook & Instagram Advertising Plans",
    description:
      "Reach your target audience with targeted Facebook and Instagram advertising campaigns. Explore Basic, Premium, and Custom Meta Ads management packages.",
    alternates: {
      canonical: "/packages/meta-ads",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Meta Ads Packages" },
  ],
  hero: {
    heading: "Meta Ads Packages",
    subheading:
      "Reach Your Target Audience with Powerful Social Media Advertising",
    description:
      "Promote your business, connect with potential customers, and grow your brand through targeted advertising campaigns on Facebook and Instagram. Our Meta Ads solutions help businesses generate awareness, leads, website traffic, and sales through strategic campaign planning and optimization.",
    primaryCta: {
      label: "View Packages",
      href: "#pricing-packages",
    },
    secondaryCta: {
      label: "Contact Us",
      href: "/#request-quote",
    },
  },
  advertisingBudgetNote: {
    label: "Advertising Budget:",
    text: "The package price covers Meta Ads campaign management services only. Advertising spend is separate and must be paid directly by the client to Meta.",
  },
  packages: [
    {
      id: "basic",
      name: "BASIC – Meta Ads Starter",
      price: "₹3,999",
      billingCycle: "/month",
      shortDescription:
        "Suitable for small businesses starting with Facebook and Instagram advertising.",
      highlights: [
        "1 Active Campaign (Facebook & Instagram Setup)",
        "2 Ad Creatives & 2 Ad Copy Variations / month",
        "Basic Audience, Location & Demographic Targeting",
        "Basic Meta Pixel Guidance, Weekly Monitoring & Monthly Report",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/meta-ads/basic",
    },
    {
      id: "premium",
      name: "PREMIUM – Meta Ads Growth",
      price: "₹7,999",
      billingCycle: "/month",
      shortDescription:
        "Suitable for growing businesses looking to generate more leads, traffic, and customer engagement.",
      badge: "Most Popular",
      isPopular: true,
      highlights: [
        "Up to 3 Active Campaigns + Retargeting Campaign Setup",
        "5 Ad Creatives, Multiple Copy Variations & A/B Testing",
        "Custom, Interest & Lookalike Audience Strategy",
        "Meta Pixel Support, 2–3x Weekly Monitoring & Detailed Report",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/meta-ads/premium",
    },
    {
      id: "custom",
      name: "CUSTOM – Meta Ads Performance",
      pricePrefix: "Starting at",
      price: "₹14,999",
      billingCycle: "/month",
      shortDescription:
        "Suitable for established businesses and brands requiring customized advertising strategies.",
      highlights: [
        "Multiple Lead, Traffic, Sales & Retargeting Campaigns",
        "10+ Ad Creatives / month & Advanced A/B Testing",
        "Meta Pixel + Conversions API Support & Funnel Strategy",
        "Competitor Ad Research & Dedicated Account Manager",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/meta-ads/custom",
    },
  ],
  comparison: {
    heading: "Package Comparison Table",
    subtitle:
      "Compare campaigns, audience targeting, creatives, tracking, and optimization across Basic, Premium, and Custom.",
    rows: [
      {
        feature: "Campaigns",
        basic: "1",
        premium: "Up to 3",
        custom: "Multiple",
      },
      {
        feature: "Audience Research",
        basic: "Basic",
        premium: "Advanced",
        custom: "Advanced",
      },
      {
        feature: "Location Targeting",
        basic: "Included",
        premium: "Included",
        custom: "Included",
      },
      {
        feature: "Interest Targeting",
        basic: "Basic",
        premium: "Advanced",
        custom: "Advanced",
      },
      {
        feature: "Custom Audiences",
        basic: "No",
        premium: "Included",
        custom: "Advanced",
      },
      {
        feature: "Lookalike Audiences",
        basic: "No",
        premium: "Strategy",
        custom: "Advanced",
      },
      {
        feature: "Monthly Ad Creatives",
        basic: "2",
        premium: "5",
        custom: "10+",
      },
      {
        feature: "Ad Copy Variations",
        basic: "2",
        premium: "Multiple",
        custom: "Multiple",
      },
      {
        feature: "A/B Testing",
        basic: "No",
        premium: "Included",
        custom: "Advanced",
      },
      {
        feature: "Meta Pixel",
        basic: "Basic Guidance",
        premium: "Setup Support",
        custom: "Advanced Support",
      },
      {
        feature: "Conversion Tracking",
        basic: "Basic",
        premium: "Included",
        custom: "Advanced",
      },
      {
        feature: "Retargeting",
        basic: "No",
        premium: "Included",
        custom: "Advanced",
      },
      {
        feature: "Campaign Monitoring",
        basic: "Weekly",
        premium: "2–3 Times Weekly",
        custom: "Regular",
      },
      {
        feature: "Campaign Optimization",
        basic: "Basic",
        premium: "Ongoing",
        custom: "Advanced",
      },
      {
        feature: "Performance Report",
        basic: "Monthly",
        premium: "Detailed Monthly",
        custom: "Customized",
      },
      {
        feature: "Account Manager",
        basic: "No",
        premium: "No",
        custom: "Dedicated",
      },
    ],
  },
  importantConditions: {
    heading: "Important Service Conditions",
    subtitle:
      "Clear expectations around ad spend billing, account ownership, and campaign performance.",
    items: metaAdsConditions,
  },
  faq: {
    heading: "Frequently Asked Questions",
    intro: "Answers to common questions about our Meta Ads Packages.",
    items: [
      {
        question: "What are Meta Ads?",
        answer:
          "Meta Ads are paid advertising campaigns run through Meta's advertising platform to promote your business, products, or services to targeted audiences across Meta's social apps.",
      },
      {
        question: "Which platforms are covered under Meta Ads?",
        answer:
          "Our Meta Ads packages cover targeted advertising campaigns across Facebook and Instagram.",
      },
      {
        question: "What is included in your Meta Ads packages?",
        answer:
          "Packages include account auditing, campaign setup, audience research and targeting, monthly ad creatives and ad copy variations, Meta Pixel guidance/support, campaign monitoring, optimization, and performance reporting.",
      },
      {
        question: "Is the advertising budget included in the package price?",
        answer:
          "No. Package prices represent Meta Ads campaign management fees only. Your advertising spend is separate and paid directly to Meta through your own ad account.",
      },
      {
        question: "Do you create ad creatives and ad copy?",
        answer:
          "Yes. Basic includes 2 ad creatives and 2 ad copy variations per month, Premium includes 5 ad creatives and multiple copy variations, and Custom includes 10+ ad creatives per month.",
      },
      {
        question: "Can you run lead generation campaigns?",
        answer:
          "Yes. We configure lead generation, traffic, awareness, and conversion-focused campaigns based on your selected package and business objective.",
      },
      {
        question: "What is Meta Pixel?",
        answer:
          "Meta Pixel is a tracking snippet placed on your website that measures visitor actions, supports conversion tracking, and enables website retargeting audiences.",
      },
      {
        question: "Do you provide retargeting campaigns?",
        answer:
          "Yes. Retargeting campaign setup is included in PREMIUM – Meta Ads Growth and expanded into full-funnel retargeting and remarketing in CUSTOM – Meta Ads Performance.",
      },
      {
        question: "How do you track advertising performance?",
        answer:
          "We monitor Meta Ads Manager metrics alongside Meta Pixel and conversion tracking (plus Conversions API support in Custom) and share monthly performance reports.",
      },
      {
        question: "Can I customize my Meta Ads package?",
        answer:
          "Yes. Our CUSTOM – Meta Ads Performance plan (starting at ₹14,999/month) is tailored to your campaign volume, creative needs, and funnel strategy.",
      },
    ],
  },
  ctaSection: {
    heading: "Ready to Launch Targeted Facebook & Instagram Ads?",
    subtitle:
      "Choose Basic, Premium, or Custom Meta Ads management and connect with your ideal audience.",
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
