import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";

export interface DigitalMarketingTier {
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

export interface DigitalMarketingComparisonRow {
  feature: string;
  basic: string;
  premium: string;
  custom: string;
}

export interface DigitalMarketingOverviewData {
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
  packages: DigitalMarketingTier[];
  comparison: {
    heading: string;
    subtitle: string;
    rows: DigitalMarketingComparisonRow[];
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

export const digitalMarketingImportantConditions: string[] = [
  "Google Ads advertising budgets are separate from the package price.",
  "Video shooting and professional video production are not included unless agreed separately.",
  "Client must provide necessary business information, images, videos, and other relevant materials.",
  "SEO rankings and guaranteed traffic numbers cannot be promised.",
  "Backlink building focuses exclusively on relevant and quality websites.",
  "Monthly services follow a recurring agreement.",
  "Additional services outside the selected package may incur additional charges.",
  "Social media post and reel quantities represent monthly deliverables.",
];

export const digitalMarketingOverviewData: DigitalMarketingOverviewData = {
  canonicalPath: "/packages/digital-marketing",
  metadata: {
    title: "Digital Marketing Packages | SEO, Social Media & Content Plans",
    description:
      "Grow your business, reach more customers, and build a powerful digital presence with our Basic, Premium, and Custom Digital Marketing Packages.",
    alternates: {
      canonical: "/packages/digital-marketing",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Digital Marketing Packages" },
  ],
  hero: {
    heading: "Digital Marketing Packages",
    subtitle:
      "Grow Your Business, Reach More Customers, and Build a Powerful Digital Presence.",
    description:
      "Choose the right digital marketing plan to increase your online visibility, attract potential customers, improve engagement, and generate more business opportunities.",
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
      name: "Basic – Digital Starter",
      price: "₹4,999",
      billingCycle: "/ Month",
      shortDescription:
        "Everything you need to start building your online presence.",
      targetAudience:
        "Small businesses, startups, local businesses, and individuals who want to establish their online presence.",
      highlights: [
        "SEO: 5 Keywords, On-Page SEO, Local SEO & 1 Blog/mo",
        "SMM (Facebook + Instagram): 8 Posts, 2 Reels & 4 Stories/mo",
        "Content Marketing: 1 SEO Blog & Basic Content Planning",
        "Support: Monthly Review, Consultation & Email Support",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/digital-marketing/basic",
    },
    {
      id: "premium",
      name: "Premium – Growth Booster",
      price: "₹9,999",
      billingCycle: "/ Month",
      shortDescription:
        "Advanced digital marketing solutions to grow your audience and generate more leads.",
      targetAudience:
        "Growing businesses that want to increase website traffic, improve social media engagement, generate leads, and strengthen their online brand.",
      badge: "Most Popular",
      isPopular: true,
      highlights: [
        "Advanced SEO: 15 Keywords, Technical Audit, 4 Blogs & 4 Backlinks/mo",
        "SMM (Instagram, Facebook, LinkedIn): 12 Posts, 4 Reels & 8 Stories/mo",
        "Content Marketing: Strategy, Research & Competitor Analysis",
        "Support: Strategy Review, Priority Email Support & Insights",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/digital-marketing/premium",
    },
    {
      id: "custom",
      name: "Custom – Digital Dominance",
      pricePrefix: "Starting at",
      price: "₹19,999",
      billingCycle: "/ Month",
      priceNote: "Final quotation depends on business requirements.",
      shortDescription:
        "Complete digital marketing solutions tailored to your business goals.",
      targetAudience:
        "Established businesses, growing brands, and enterprises looking for comprehensive digital marketing solutions.",
      highlights: [
        "Advanced SEO: Custom Strategy, Link Building & CRO",
        "Complete SMM (All Relevant Platforms): 20+ Posts, 8+ Reels & 12+ Stories/mo",
        "Google Ads Management: Search, Display, YouTube & Remarketing",
        "Email Marketing, Influencer Coordination & Dedicated Account Manager",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/digital-marketing/custom",
    },
  ],
  comparison: {
    heading: "Package Comparison Table",
    subtitle:
      "Compare monthly deliverables across Basic, Premium, and Custom Digital Marketing packages.",
    rows: [
      {
        feature: "SEO Keywords",
        basic: "5",
        premium: "15",
        custom: "Custom",
      },
      {
        feature: "SEO Blogs / Month",
        basic: "1",
        premium: "4",
        custom: "Custom",
      },
      {
        feature: "Social Platforms",
        basic: "2 (Facebook, Instagram)",
        premium: "3 (Instagram, Facebook, LinkedIn)",
        custom: "As Required",
      },
      {
        feature: "Social Posts / Month",
        basic: "8",
        premium: "12",
        custom: "20+",
      },
      {
        feature: "Reels / Month",
        basic: "2",
        premium: "4",
        custom: "8+",
      },
      {
        feature: "Stories / Month",
        basic: "4",
        premium: "8",
        custom: "12+",
      },
      {
        feature: "Google Ads",
        basic: "Not Included",
        premium: "Not Included",
        custom: "Included",
      },
      {
        feature: "Email Marketing",
        basic: "Not Included",
        premium: "Not Included",
        custom: "Available",
      },
      {
        feature: "Influencer Marketing",
        basic: "Not Included",
        premium: "Not Included",
        custom: "Available",
      },
      {
        feature: "Reporting",
        basic: "Monthly",
        premium: "Monthly",
        custom: "Advanced",
      },
    ],
  },
  importantConditions: {
    heading: "Important Business Conditions",
    subtitle:
      "Transparent terms and deliverables so you know exactly what is included in every monthly plan.",
    items: digitalMarketingImportantConditions,
  },
  faq: {
    heading: "Frequently Asked Questions",
    intro:
      "Answers to common questions about our Digital Marketing packages.",
    items: [
      {
        question: "What is included in the Basic Digital Marketing package?",
        answer:
          "The Basic – Digital Starter package (₹4,999/month) includes foundational SEO for 5 keywords, Google Analytics and Search Console setup, Google Business Profile optimization, 1 SEO blog article per month, organic social media management on Facebook and Instagram (8 posts, 2 reels, 4 stories monthly), basic content planning, and monthly performance reporting.",
      },
      {
        question: "What is the difference between Basic and Premium?",
        answer:
          "Premium – Growth Booster (₹9,999/month) expands SEO to 15 keywords, adds a Technical SEO audit, competitor analysis, 4 SEO blogs, and 4 quality backlinks per month, and scales organic social media to 3 platforms (Instagram, Facebook, LinkedIn) with 12 posts, 4 reels, 8 stories, a custom content calendar, and community management.",
      },
      {
        question: "Which social media platforms do you manage?",
        answer:
          "Basic covers Facebook and Instagram. Premium covers Instagram, Facebook, and LinkedIn. Custom – Digital Dominance supports Instagram, Facebook, LinkedIn, YouTube, and other relevant platforms based on your audience.",
      },
      {
        question: "Do you create social media posts and reels?",
        answer:
          "Yes. Every package includes monthly designed social media posts, reels/short videos, stories, captions, and hashtag research. Professional video shooting and production are not included unless agreed separately, so reels are edited from client-provided clips, product media, or motion graphics.",
      },
      {
        question: "Is the advertising budget included in the package?",
        answer:
          "No. Paid advertising management (Google Ads in the Custom package) is separate from your actual ad spend. Any Google Ads media budget is paid directly by the client.",
      },
      {
        question: "How long does SEO take to show results?",
        answer:
          "SEO is a compounding channel. Technical fixes and on-page improvements take effect within the first few weeks, while meaningful keyword movement and organic traffic growth typically build over 3 to 6 months depending on competition and industry.",
      },
      {
        question: "Do you provide monthly performance reports?",
        answer:
          "Yes. All packages include monthly SEO and social media performance reports, with Custom – Digital Dominance providing advanced custom reporting and regular strategy meetings.",
      },
      {
        question: "Can I upgrade my package later?",
        answer:
          "Yes. Because monthly services run on a recurring agreement, you can upgrade from Basic to Premium or move to a Custom plan at the start of any billing cycle as your goals grow.",
      },
      {
        question: "Can I customize my digital marketing package?",
        answer:
          "Yes. Our Custom – Digital Dominance plan (starting at ₹19,999/month) is tailored to your exact business requirements, including keyword volume, social platforms, Google Ads, email marketing, and influencer coordination.",
      },
    ],
  },
  ctaSection: {
    heading: "Ready to Grow Your Digital Presence?",
    subtitle:
      "Get started with Basic, Premium, or request a custom digital marketing proposal tailored to your business goals.",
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
