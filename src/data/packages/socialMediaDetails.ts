import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";
import { socialMediaConditions } from "./socialMediaPlans";

export type SocialMediaSlug = "basic" | "premium" | "custom";

export interface SocialMediaDetailData {
  slug: SocialMediaSlug;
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
    platformsCovered: string[];
  };
  includedServices: string[];
  monthlyDeliverables: {
    label: string;
    quantity: string;
    detail: string;
  }[];
  planningAndPublishing: {
    title: string;
    description: string;
  }[];
  reportingAndAnalytics: {
    title: string;
    description: string;
  }[];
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

export const socialMediaDetails: Record<
  SocialMediaSlug,
  SocialMediaDetailData
> = {
  basic: {
    slug: "basic",
    canonicalPath: "/packages/social-media-management/basic",
    metadata: {
      title: "BASIC – Social Starter (₹2,999/mo) | Social Media Management",
      description:
        "Suitable for small businesses and startups beginning their social media journey: Facebook & Instagram management, 8 posts, 2 reels, 4 stories, and monthly reporting.",
      alternates: { canonical: "/packages/social-media-management/basic" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Social Media Packages", href: "/packages/social-media" },
      { label: "BASIC – Social Starter" },
    ],
    overview: {
      packageLabel: "Basic Package",
      title: "BASIC – Social Starter",
      price: "₹2,999",
      billingCycle: "/month",
      description:
        "Suitable for small businesses and startups beginning their social media journey with consistent organic posts, reels, and profile optimization.",
      platformsCovered: ["Facebook", "Instagram"],
    },
    includedServices: [
      "Management of 2 social media platforms",
      "Facebook and Instagram account management",
      "8 creative posts per month",
      "2 reels per month",
      "4 stories per month",
      "Basic content calendar",
      "Captions and hashtag research",
      "Basic profile optimization",
      "Content scheduling and publishing",
      "Basic audience engagement",
      "Monthly performance report",
    ],
    monthlyDeliverables: [
      {
        label: "Creative Posts",
        quantity: "8 / month",
        detail: "Branded static or carousel posts designed for Facebook and Instagram.",
      },
      {
        label: "Reels / Short Videos",
        quantity: "2 / month",
        detail: "Short-form vertical reels edited from client-provided clips or brand assets.",
      },
      {
        label: "Stories",
        quantity: "4 / month",
        detail: "Timely story updates to keep your audience engaged throughout the month.",
      },
    ],
    planningAndPublishing: [
      {
        title: "Basic Profile Optimization",
        description:
          "Optimize your Facebook and Instagram bios, profile visuals, and contact links for a clean, trustworthy brand impression.",
      },
      {
        title: "Basic Content Calendar",
        description:
          "Organize your monthly posts, reels, and stories around key products, services, and seasonal dates.",
      },
      {
        title: "Captions & Hashtag Research",
        description:
          "Write clear, engaging captions paired with relevant hashtags to support organic reach.",
      },
      {
        title: "Content Scheduling & Basic Engagement",
        description:
          "Publish content consistently and handle basic audience engagement across your channels.",
      },
    ],
    reportingAndAnalytics: [
      {
        title: "Monthly Performance Report",
        description:
          "Receive a clear monthly overview of post reach, engagement, follower growth, and top-performing content.",
      },
    ],
    importantConditions: socialMediaConditions,
    faq: [
      {
        question: "Which platforms are included in BASIC – Social Starter?",
        answer:
          "Basic includes organic management of 2 platforms: Facebook and Instagram.",
      },
      {
        question: "Are paid Meta Ads included in this package?",
        answer:
          "No. This package covers organic social media management only. Paid advertising is not included.",
      },
      {
        question: "Can I upgrade to PREMIUM – Social Growth later?",
        answer:
          "Yes, you can upgrade anytime to add LinkedIn, increase monthly posts/reels/stories, and include community management and competitor analysis.",
      },
    ],
    cta: {
      heading: "Start Your Social Media Journey",
      subtitle:
        "Choose BASIC – Social Starter (₹2,999/month) or contact us to get started.",
      primaryLabel: "Get Started",
      primaryHref: "/#request-quote",
      secondaryLabel: "Contact Us",
      secondaryHref: "/#request-quote",
    },
  },

  premium: {
    slug: "premium",
    canonicalPath: "/packages/social-media-management/premium",
    metadata: {
      title: "PREMIUM – Social Growth (₹5,999/mo) | Social Media Management",
      description:
        "Suitable for growing businesses wanting consistent content and stronger engagement across Facebook, Instagram, and LinkedIn: 12 posts, 4 reels, 8 stories, and community management.",
      alternates: { canonical: "/packages/social-media-management/premium" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Social Media Packages", href: "/packages/social-media" },
      { label: "PREMIUM – Social Growth" },
    ],
    overview: {
      badge: "Most Popular",
      packageLabel: "Premium Package",
      title: "PREMIUM – Social Growth",
      price: "₹5,999",
      billingCycle: "/month",
      description:
        "Suitable for growing businesses that want consistent content and stronger audience engagement across Facebook, Instagram, and LinkedIn.",
      platformsCovered: ["Facebook", "Instagram", "LinkedIn"],
    },
    includedServices: [
      "Management of 3 social media platforms",
      "Facebook, Instagram, and LinkedIn",
      "12 creative posts per month",
      "4 reels per month",
      "8 stories per month",
      "Monthly content calendar",
      "Creative captions and hashtag strategy",
      "Profile optimization",
      "Content scheduling and publishing",
      "Community management",
      "Comment and message monitoring",
      "Competitor content analysis",
      "Monthly analytics and performance report",
    ],
    monthlyDeliverables: [
      {
        label: "Creative Posts",
        quantity: "12 / month",
        detail: "Custom-designed posts adapted across Facebook, Instagram, and LinkedIn.",
      },
      {
        label: "Reels / Short Videos",
        quantity: "4 / month",
        detail: "Weekly short-form video deliverables to strengthen organic discovery.",
      },
      {
        label: "Stories",
        quantity: "8 / month",
        detail: "Twice-weekly story graphics for updates, offers, and brand engagement.",
      },
    ],
    planningAndPublishing: [
      {
        title: "Monthly Content Calendar & Hashtag Strategy",
        description:
          "Structured monthly publishing plan paired with creative captions and researched hashtag sets.",
      },
      {
        title: "Advanced Profile Optimization & Scheduling",
        description:
          "Keep profiles polished across Facebook, Instagram, and LinkedIn with consistent timed publishing.",
      },
      {
        title: "Community Management & Monitoring",
        description:
          "Active monitoring of comments and messages to keep audience interactions responsive.",
      },
      {
        title: "Competitor Content Analysis",
        description:
          "Track what competitors publish and refine your content themes to stand out.",
      },
    ],
    reportingAndAnalytics: [
      {
        title: "Monthly Analytics and Performance Report",
        description:
          "Comprehensive monthly breakdown of reach, impressions, engagement rates, and audience growth across all 3 platforms.",
      },
    ],
    importantConditions: socialMediaConditions,
    faq: [
      {
        question: "Why is PREMIUM – Social Growth the most popular choice?",
        answer:
          "It covers 3 key platforms (Facebook, Instagram, LinkedIn), 12 creative posts, 4 reels, 8 stories, community management with comment/message monitoring, and competitor content analysis.",
      },
      {
        question: "Does Premium include comment and message monitoring?",
        answer:
          "Yes. Community management and comment and message monitoring are included in Premium – Social Growth.",
      },
      {
        question: "Are video shoots included for the 4 monthly reels?",
        answer:
          "No. Content shooting and professional video production are not included unless separately agreed.",
      },
    ],
    cta: {
      heading: "Grow Your Audience with PREMIUM – Social Growth",
      subtitle:
        "Get started with ₹5,999/month organic social media management across 3 platforms.",
      primaryLabel: "Get Started",
      primaryHref: "/#request-quote",
      secondaryLabel: "Contact Us",
      secondaryHref: "/#request-quote",
    },
  },

  custom: {
    slug: "custom",
    canonicalPath: "/packages/social-media-management/custom",
    metadata: {
      title: "CUSTOM – Social Media Pro (Starting at ₹11,999/mo) | Social Media",
      description:
        "Suitable for established businesses requiring a customized social media strategy: 20+ posts, 8+ reels, 12+ stories, brand-focused design, and dedicated account manager.",
      alternates: { canonical: "/packages/social-media-management/custom" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Social Media Packages", href: "/packages/social-media" },
      { label: "CUSTOM – Social Media Pro" },
    ],
    overview: {
      packageLabel: "Custom Package",
      title: "CUSTOM – Social Media Pro",
      pricePrefix: "Starting at",
      price: "₹11,999",
      billingCycle: "/month",
      description:
        "Suitable for established businesses that require a customized social media strategy, high-frequency creative output, and a dedicated account manager.",
      platformsCovered: ["Selected Social Media Platforms (Customized)"],
    },
    includedServices: [
      "Management of selected social media platforms",
      "Customized content strategy",
      "20+ creative posts per month",
      "8+ reels per month",
      "12+ stories per month",
      "Advanced content calendar",
      "Brand-focused creative design",
      "Customized captions and hashtag strategy",
      "Advanced profile optimization",
      "Content scheduling and publishing",
      "Audience engagement and community management",
      "Competitor analysis",
      "Monthly performance analysis",
      "Strategy optimization",
      "Dedicated account manager",
    ],
    monthlyDeliverables: [
      {
        label: "Creative Posts",
        quantity: "20+ / month",
        detail: "High-frequency, brand-focused creative designs tailored to your selected platforms.",
      },
      {
        label: "Reels / Short Videos",
        quantity: "8+ / month",
        detail: "Consistent short-form video output to maximize organic reach.",
      },
      {
        label: "Stories",
        quantity: "12+ / month",
        detail: "Frequent story sequences supporting launches, brand storytelling, and engagement.",
      },
    ],
    planningAndPublishing: [
      {
        title: "Customized Content Strategy & Advanced Calendar",
        description:
          "Tailored content pillars, brand-focused creative direction, and an advanced monthly editorial calendar.",
      },
      {
        title: "Advanced Profile Optimization & Publishing",
        description:
          "Cohesive optimization and consistent scheduling across all selected platforms.",
      },
      {
        title: "Audience Engagement & Community Management",
        description:
          "Active community management to build loyalty and handle audience interactions.",
      },
      {
        title: "Dedicated Account Manager & Strategy Optimization",
        description:
          "Work directly with a dedicated account manager who aligns monthly creative output with business goals.",
      },
    ],
    reportingAndAnalytics: [
      {
        title: "Detailed Monthly Performance Analysis",
        description:
          "Deep-dive monthly analytics paired with ongoing strategy optimization and competitor insights.",
      },
    ],
    importantConditions: socialMediaConditions,
    faq: [
      {
        question: "Which platforms can we include in CUSTOM – Social Media Pro?",
        answer:
          "You can select the exact combination of platforms relevant to your brand—such as Instagram, Facebook, LinkedIn, YouTube, or others.",
      },
      {
        question: "Do I get a dedicated account manager?",
        answer:
          "Yes. CUSTOM – Social Media Pro includes a dedicated account manager along with ongoing strategy optimization.",
      },
      {
        question: "Are paid ads included in CUSTOM – Social Media Pro?",
        answer:
          "No. This package covers organic social media management only; paid advertising is not included.",
      },
    ],
    cta: {
      heading: "Customize Your Social Media Pro Strategy",
      subtitle:
        "Starting at ₹11,999/month. Contact our team to tailor platforms and deliverables to your brand.",
      primaryLabel: "Get Started",
      primaryHref: "/#request-quote",
      secondaryLabel: "Contact Us",
      secondaryHref: "/#request-quote",
    },
  },
};

export const socialMediaSlugs: SocialMediaSlug[] = [
  "basic",
  "premium",
  "custom",
];
