import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";

export interface SocialMediaTier {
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

export interface SocialMediaComparisonRow {
  feature: string;
  basic: string;
  premium: string;
  custom: string;
}

export interface SocialMediaOverviewData {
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
  packages: SocialMediaTier[];
  comparison: {
    heading: string;
    subtitle: string;
    rows: SocialMediaComparisonRow[];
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

export const socialMediaConditions: string[] = [
  "This package covers organic social media management only.",
  "Paid advertising, including Meta Ads and other paid campaigns, is not included.",
  "Content shooting and professional video production are not included unless separately agreed.",
  "The client must provide the necessary account access and brand information.",
  "The number of posts, reels, and stories matches the selected package.",
  "Results such as followers, reach, engagement, and sales cannot be guaranteed.",
];

export const socialMediaOverviewData: SocialMediaOverviewData = {
  canonicalPath: "/packages/social-media",
  metadata: {
    title: "Social Media Management Packages | Organic Social Growth Plans",
    description:
      "Build a stronger social presence for your business with strategic content planning, creative posts, engaging reels, and consistent account management.",
    alternates: {
      canonical: "/packages/social-media",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Social Media Management Packages" },
  ],
  hero: {
    heading: "Social Media Management Packages",
    subheading: "Build a Stronger Social Presence for Your Business",
    description:
      "Grow your brand's online presence with strategic content planning, creative social media posts, engaging reels, and consistent account management. Choose a package that matches your business goals.",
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
      name: "BASIC – Social Starter",
      price: "₹2,999",
      billingCycle: "/month",
      shortDescription:
        "Suitable for small businesses and startups beginning their social media journey.",
      highlights: [
        "2 Platforms (Facebook & Instagram)",
        "8 Creative Posts, 2 Reels & 4 Stories / month",
        "Basic Content Calendar, Captions & Hashtag Research",
        "Basic Profile Optimization, Scheduling & Monthly Report",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/social-media-management/basic",
    },
    {
      id: "premium",
      name: "PREMIUM – Social Growth",
      price: "₹5,999",
      billingCycle: "/month",
      shortDescription:
        "Suitable for growing businesses that want consistent content and stronger audience engagement.",
      badge: "Most Popular",
      isPopular: true,
      highlights: [
        "3 Platforms (Facebook, Instagram & LinkedIn)",
        "12 Creative Posts, 4 Reels & 8 Stories / month",
        "Monthly Content Calendar, Profile Optimization & Scheduling",
        "Community Management, Comment Monitoring & Competitor Analysis",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/social-media-management/premium",
    },
    {
      id: "custom",
      name: "CUSTOM – Social Media Pro",
      pricePrefix: "Starting at",
      price: "₹11,999",
      billingCycle: "/month",
      shortDescription:
        "Suitable for established businesses that require a customized social media strategy.",
      highlights: [
        "Selected Social Media Platforms & Customized Strategy",
        "20+ Creative Posts, 8+ Reels & 12+ Stories / month",
        "Advanced Content Calendar & Brand-Focused Creative Design",
        "Competitor Analysis, Strategy Optimization & Dedicated Account Manager",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/social-media-management/custom",
    },
  ],
  comparison: {
    heading: "Package Comparison Table",
    subtitle:
      "Compare platforms, monthly content deliverables, optimization, and reporting across Basic, Premium, and Custom.",
    rows: [
      {
        feature: "Platforms",
        basic: "2",
        premium: "3",
        custom: "Customized",
      },
      {
        feature: "Monthly Posts",
        basic: "8",
        premium: "12",
        custom: "20+",
      },
      {
        feature: "Monthly Reels",
        basic: "2",
        premium: "4",
        custom: "8+",
      },
      {
        feature: "Monthly Stories",
        basic: "4",
        premium: "8",
        custom: "12+",
      },
      {
        feature: "Content Calendar",
        basic: "Basic",
        premium: "Advanced",
        custom: "Customized",
      },
      {
        feature: "Profile Optimization",
        basic: "Basic",
        premium: "Advanced",
        custom: "Advanced",
      },
      {
        feature: "Hashtag Research",
        basic: "Basic",
        premium: "Advanced",
        custom: "Customized",
      },
      {
        feature: "Community Management",
        basic: "Basic",
        premium: "Included",
        custom: "Advanced",
      },
      {
        feature: "Competitor Analysis",
        basic: "No",
        premium: "Included",
        custom: "Included",
      },
      {
        feature: "Performance Reports",
        basic: "Monthly",
        premium: "Monthly",
        custom: "Detailed Monthly",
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
      "Clear scope and expectations for our organic social media management plans.",
    items: socialMediaConditions,
  },
  faq: {
    heading: "Frequently Asked Questions",
    intro:
      "Answers to common questions about our Social Media Management packages.",
    items: [
      {
        question: "Which social media platforms do you manage?",
        answer:
          "Basic manages 2 platforms (Facebook and Instagram). Premium manages 3 platforms (Facebook, Instagram, and LinkedIn). Custom – Social Media Pro manages all selected platforms tailored to your audience.",
      },
      {
        question: "Do you create posts and reels?",
        answer:
          "Yes. All packages include monthly creative posts, reels/short videos, and stories. Professional video shooting and production are not included unless separately agreed, so reels are edited from client-provided clips, brand visuals, or motion graphics.",
      },
      {
        question: "Do you provide captions and hashtags?",
        answer:
          "Yes. Every package includes tailored caption writing and researched hashtags matched to your industry and target audience.",
      },
      {
        question: "Do you manage comments and messages?",
        answer:
          "Basic includes basic audience engagement. Premium includes community management with comment and message monitoring, and Custom provides advanced community management.",
      },
      {
        question: "Are paid advertisements included?",
        answer:
          "No. These packages cover organic social media management only. Paid advertising, including Meta Ads and other paid campaigns, is not included.",
      },
      {
        question: "Can I customize my package?",
        answer:
          "Yes. Our Custom – Social Media Pro plan (starting at ₹11,999/month) allows you to customize platforms, content volume, strategy, and creative requirements.",
      },
      {
        question: "How will I receive monthly performance reports?",
        answer:
          "You will receive a clear monthly analytics and performance report covering reach, impressions, engagement, follower activity, and top-performing content.",
      },
    ],
  },
  ctaSection: {
    heading: "Ready to Grow Your Brand on Social Media?",
    subtitle:
      "Choose Basic, Premium, or Custom Social Media Pro and let our team handle your monthly content and publishing.",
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
