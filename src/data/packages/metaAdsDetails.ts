import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";
import { metaAdsConditions } from "./metaAdsPlans";

export type MetaAdsSlug = "basic" | "premium" | "custom";

export interface MetaAdsSectionBlock {
  id: string;
  title: string;
  subtitle?: string;
  items: {
    title: string;
    description: string;
  }[];
}

export interface MetaAdsDetailData {
  slug: MetaAdsSlug;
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
    budgetClarification: string;
    highlights: string[];
  };
  includedServices: string[];
  campaignSetup: MetaAdsSectionBlock;
  audienceTargeting: MetaAdsSectionBlock;
  creativeCopywriting: MetaAdsSectionBlock;
  pixelTracking: MetaAdsSectionBlock;
  monitoringOptimization: MetaAdsSectionBlock;
  reportingAnalytics: MetaAdsSectionBlock;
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

export const metaAdsDetails: Record<MetaAdsSlug, MetaAdsDetailData> = {
  basic: {
    slug: "basic",
    canonicalPath: "/packages/meta-ads/basic",
    metadata: {
      title: "BASIC – Meta Ads Starter (₹3,999/mo) | Meta Ads Packages",
      description:
        "Suitable for small businesses starting with Facebook and Instagram advertising: 1 active campaign, 2 ad creatives, 2 copy variations, weekly monitoring, and monthly report.",
      alternates: { canonical: "/packages/meta-ads/basic" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Meta Ads Packages", href: "/packages/meta-ads" },
      { label: "BASIC – Meta Ads Starter" },
    ],
    overview: {
      packageLabel: "Basic Package",
      title: "BASIC – Meta Ads Starter",
      price: "₹3,999",
      billingCycle: "/month",
      description:
        "Suitable for small businesses starting with Facebook and Instagram advertising to build local awareness, website traffic, or initial inquiries.",
      budgetClarification:
        "Advertising Budget: The ₹3,999/month fee covers Meta Ads campaign management only. Advertising spend is separate and paid directly to Meta.",
      highlights: [
        "1 Active Facebook & Instagram Advertising Campaign",
        "2 Ad Creatives & 2 Ad Copy Variations per Month",
        "Location, Demographic & Basic Audience Targeting",
        "Basic Meta Pixel Guidance, Weekly Monitoring & Monthly Report",
      ],
    },
    includedServices: [
      "Meta Ads account and campaign audit",
      "Facebook and Instagram advertising setup",
      "1 active advertising campaign",
      "Basic audience research",
      "Location and demographic targeting",
      "2 ad creatives per month",
      "2 ad copy variations",
      "Basic campaign setup",
      "Audience targeting configuration",
      "Basic Meta Pixel setup guidance",
      "Weekly campaign monitoring",
      "Basic campaign optimization",
      "Monthly performance report",
    ],
    campaignSetup: {
      id: "campaign-setup",
      title: "Campaign Setup and Management Details",
      items: [
        {
          title: "Meta Ads Account and Campaign Audit",
          description:
            "Review your Meta Business / Ad Account setup and past campaign settings before launching.",
        },
        {
          title: "Facebook and Instagram Advertising Setup",
          description:
            "Configure placements across Facebook and Instagram feeds/stories for your business.",
        },
        {
          title: "1 Active Advertising Campaign",
          description:
            "Set up and manage one focused campaign aligned with your primary goal.",
        },
      ],
    },
    audienceTargeting: {
      id: "audience-targeting",
      title: "Audience Research and Targeting",
      items: [
        {
          title: "Basic Audience Research",
          description:
            "Identify relevant customer interests and profile attributes for your niche.",
        },
        {
          title: "Location and Demographic Targeting",
          description:
            "Target the exact cities, regions, age brackets, and demographics you serve.",
        },
        {
          title: "Audience Targeting Configuration",
          description:
            "Configure ad set targeting cleanly to avoid wasted impressions.",
        },
      ],
    },
    creativeCopywriting: {
      id: "creative-copywriting",
      title: "Ad Creative and Copywriting Details",
      items: [
        {
          title: "2 Ad Creatives per Month",
          description:
            "Two custom static/graphic ad creatives designed for Facebook and Instagram.",
        },
        {
          title: "2 Ad Copy Variations",
          description:
            "Two primary text and headline variations written to encourage clicks and inquiries.",
        },
      ],
    },
    pixelTracking: {
      id: "pixel-tracking",
      title: "Pixel and Conversion Tracking Details",
      items: [
        {
          title: "Basic Meta Pixel Setup Guidance",
          description:
            "Provide step-by-step guidance for installing the Meta Pixel on your website.",
        },
      ],
    },
    monitoringOptimization: {
      id: "monitoring-optimization",
      title: "Campaign Monitoring and Optimization",
      items: [
        {
          title: "Weekly Campaign Monitoring",
          description:
            "Review delivery, spend pacing, and ad metrics every week.",
        },
        {
          title: "Basic Campaign Optimization",
          description:
            "Make foundational adjustments to keep your active campaign running smoothly.",
        },
      ],
    },
    reportingAnalytics: {
      id: "reporting-analytics",
      title: "Reporting and Analytics",
      items: [
        {
          title: "Monthly Performance Report",
          description:
            "Monthly summary covering reach, impressions, clicks, CTR, and campaign spend efficiency.",
        },
      ],
    },
    importantConditions: metaAdsConditions,
    faq: [
      {
        question: "Does ₹3,999/month include my Facebook and Instagram ad spend?",
        answer:
          "No. ₹3,999/month is the campaign management fee only. Your actual advertising budget is paid directly to Meta through your ad account.",
      },
      {
        question: "How many creatives are included in BASIC – Meta Ads Starter?",
        answer:
          "Basic includes 2 ad creatives and 2 ad copy variations per month for 1 active campaign.",
      },
      {
        question: "Can I upgrade to PREMIUM – Meta Ads Growth later?",
        answer:
          "Yes, you can upgrade anytime to run up to 3 campaigns, 5 creatives/month, A/B testing, Custom & Lookalike audiences, and retargeting.",
      },
    ],
    cta: {
      heading: "Start Advertising on Facebook & Instagram",
      subtitle:
        "Choose BASIC – Meta Ads Starter (₹3,999/month management fee) or contact us to get started.",
      primaryLabel: "Get Started",
      primaryHref: "/#request-quote",
      secondaryLabel: "Contact Us",
      secondaryHref: "/#request-quote",
    },
  },

  premium: {
    slug: "premium",
    canonicalPath: "/packages/meta-ads/premium",
    metadata: {
      title: "PREMIUM – Meta Ads Growth (₹7,999/mo) | Meta Ads Packages",
      description:
        "Suitable for growing businesses: up to 3 active Meta Ads campaigns, 5 creatives/month, A/B testing, Custom & Lookalike audiences, retargeting, and 2–3x weekly monitoring.",
      alternates: { canonical: "/packages/meta-ads/premium" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Meta Ads Packages", href: "/packages/meta-ads" },
      { label: "PREMIUM – Meta Ads Growth" },
    ],
    overview: {
      badge: "Most Popular",
      packageLabel: "Premium Package",
      title: "PREMIUM – Meta Ads Growth",
      price: "₹7,999",
      billingCycle: "/month",
      description:
        "Suitable for growing businesses looking to generate more leads, website traffic, and customer engagement with multi-campaign testing and retargeting.",
      budgetClarification:
        "Advertising Budget: The ₹7,999/month fee covers Meta Ads campaign management only. Advertising spend is separate and paid directly to Meta.",
      highlights: [
        "Up to 3 Active Campaigns + Retargeting Campaign Setup",
        "5 Ad Creatives, Multiple Copy Variations & A/B Testing",
        "Custom, Interest, Behavior & Lookalike Audience Strategy",
        "Meta Pixel Support, Conversion Tracking & 2–3x Weekly Monitoring",
      ],
    },
    includedServices: [
      "Complete Meta Ads account audit",
      "Facebook and Instagram campaign setup",
      "Up to 3 active advertising campaigns",
      "Advanced audience research",
      "Custom audience targeting",
      "Interest and behavior targeting",
      "Lookalike audience strategy",
      "5 ad creatives per month",
      "Multiple ad copy variations",
      "A/B testing for creatives and audiences",
      "Meta Pixel implementation support",
      "Conversion tracking setup",
      "Retargeting campaign setup",
      "2–3 times weekly campaign monitoring",
      "Budget allocation recommendations",
      "Ongoing campaign optimization",
      "Detailed monthly performance report",
    ],
    campaignSetup: {
      id: "campaign-setup",
      title: "Campaign Setup and Management Details",
      items: [
        {
          title: "Complete Meta Ads Account Audit",
          description:
            "Diagnostic audit of your Business Manager, historical ad sets, audiences, and creative fatigue.",
        },
        {
          title: "Up to 3 Active Campaigns + Retargeting Setup",
          description:
            "Run up to 3 active campaigns across Facebook and Instagram, including retargeting warm prospects.",
        },
      ],
    },
    audienceTargeting: {
      id: "audience-targeting",
      title: "Audience Research and Targeting",
      items: [
        {
          title: "Advanced Audience, Interest & Behavior Targeting",
          description:
            "Build layered interest and behavioral segments matched to buyer intent.",
        },
        {
          title: "Custom & Lookalike Audience Strategy",
          description:
            "Retarget website visitors and social engagers, and scale reach with Lookalike audiences.",
        },
      ],
    },
    creativeCopywriting: {
      id: "creative-copywriting",
      title: "Ad Creative and Copywriting Details",
      items: [
        {
          title: "5 Ad Creatives & Multiple Copy Variations",
          description:
            "Five fresh monthly ad creatives paired with multiple headline and copy angles.",
        },
        {
          title: "A/B Testing for Creatives and Audiences",
          description:
            "Systematically test creatives against audience segments to identify top performers.",
        },
      ],
    },
    pixelTracking: {
      id: "pixel-tracking",
      title: "Pixel and Conversion Tracking Details",
      items: [
        {
          title: "Meta Pixel Implementation Support",
          description:
            "Hands-on support configuring the Meta Pixel on your website.",
        },
        {
          title: "Conversion Tracking Setup",
          description:
            "Track key events such as lead form submissions and high-intent website actions.",
        },
      ],
    },
    monitoringOptimization: {
      id: "monitoring-optimization",
      title: "Campaign Monitoring and Optimization",
      items: [
        {
          title: "2–3 Times Weekly Campaign Monitoring",
          description:
            "Frequent review of cost per result, frequency, CTR, and audience performance.",
        },
        {
          title: "Budget Allocation & Ongoing Optimization",
          description:
            "Shift budget toward winning ad sets and pause underperforming creatives.",
        },
      ],
    },
    reportingAnalytics: {
      id: "reporting-analytics",
      title: "Reporting and Analytics",
      items: [
        {
          title: "Detailed Monthly Performance Report",
          description:
            "Comprehensive breakdown of campaign spend, leads/traffic, creative winners, and next-month actions.",
        },
      ],
    },
    importantConditions: metaAdsConditions,
    faq: [
      {
        question: "Why is PREMIUM – Meta Ads Growth the most popular option?",
        answer:
          "It includes up to 3 active campaigns, 5 ad creatives per month, A/B testing, Custom & Lookalike audiences, retargeting setup, Meta Pixel conversion tracking, and 2–3x weekly monitoring.",
      },
      {
        question: "Do I retain access to my Meta Business account?",
        answer:
          "Yes. You retain full ownership and administrative access to your Meta Business account and ad account.",
      },
      {
        question: "Are landing page designs or video shoots included?",
        answer:
          "No. Landing page development, professional photoshoots, and video production are not included unless separately agreed.",
      },
    ],
    cta: {
      heading: "Scale Leads & Engagement with Premium Meta Ads",
      subtitle:
        "Choose PREMIUM – Meta Ads Growth (₹7,999/month management fee) or contact us to get started.",
      primaryLabel: "Get Started",
      primaryHref: "/#request-quote",
      secondaryLabel: "Contact Us",
      secondaryHref: "/#request-quote",
    },
  },

  custom: {
    slug: "custom",
    canonicalPath: "/packages/meta-ads/custom",
    metadata: {
      title: "CUSTOM – Meta Ads Performance (Starting at ₹14,999/mo) | Meta Ads",
      description:
        "Full-funnel Facebook and Instagram advertising: multiple campaigns, 10+ creatives/month, Pixel & Conversions API support, competitor research, and dedicated account manager.",
      alternates: { canonical: "/packages/meta-ads/custom" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Meta Ads Packages", href: "/packages/meta-ads" },
      { label: "CUSTOM – Meta Ads Performance" },
    ],
    overview: {
      packageLabel: "Custom Package",
      title: "CUSTOM – Meta Ads Performance",
      pricePrefix: "Starting at",
      price: "₹14,999",
      billingCycle: "/month",
      description:
        "Suitable for established businesses and brands requiring customized full-funnel advertising strategies, 10+ monthly creatives, Conversions API support, and a dedicated account manager.",
      budgetClarification:
        "Advertising Budget: Management fees start at ₹14,999/month based on scope. Advertising spend is separate and paid directly to Meta.",
      highlights: [
        "Multiple Lead, Traffic, Sales & Retargeting Campaigns",
        "10+ Ad Creatives / month & Advanced A/B Testing",
        "Meta Pixel & Conversions API Support + Funnel Strategy",
        "Competitor Ad Research & Dedicated Account Manager",
      ],
    },
    includedServices: [
      "Comprehensive Meta Ads account audit",
      "Customized advertising strategy",
      "Multiple campaign creation and management",
      "Advanced audience research and segmentation",
      "Custom and Lookalike audience strategies",
      "Lead generation campaigns",
      "Website traffic campaigns",
      "Sales and conversion campaigns",
      "Retargeting and remarketing campaigns",
      "10+ ad creatives per month",
      "Multiple ad copy variations",
      "Advanced A/B testing",
      "Meta Pixel and Conversions API setup assistance",
      "Advanced conversion tracking",
      "Funnel-based advertising strategy",
      "Campaign budget optimization",
      "Regular campaign monitoring",
      "Performance analysis and optimization",
      "Competitor advertising research",
      "Detailed performance reports",
      "Dedicated account manager",
    ],
    campaignSetup: {
      id: "campaign-setup",
      title: "Campaign Setup and Management Details",
      items: [
        {
          title: "Comprehensive Audit & Funnel-Based Strategy",
          description:
            "Architect top-, middle-, and bottom-of-funnel campaigns tailored to your sales cycle.",
        },
        {
          title: "Lead, Traffic, Sales & Retargeting Campaigns",
          description:
            "Run multiple coordinated campaigns across awareness, traffic, lead generation, sales, and remarketing.",
        },
      ],
    },
    audienceTargeting: {
      id: "audience-targeting",
      title: "Audience Research and Targeting",
      items: [
        {
          title: "Advanced Audience Research & Segmentation",
          description:
            "Granular audience segmentation with exclusion rules to prevent overlap.",
        },
        {
          title: "Custom & Lookalike Audience Strategies",
          description:
            "Scale high-value customer Lookalikes and multi-window website/engagement retargeting.",
        },
        {
          title: "Competitor Advertising Research",
          description:
            "Analyze competitor ad angles and offers to sharpen positioning.",
        },
      ],
    },
    creativeCopywriting: {
      id: "creative-copywriting",
      title: "Ad Creative and Copywriting Details",
      items: [
        {
          title: "10+ Ad Creatives per Month & Multiple Copy Variations",
          description:
            "High-volume monthly creative production tailored to each funnel stage.",
        },
        {
          title: "Advanced A/B Testing",
          description:
            "Structured testing of hooks, formats, and CTAs to combat creative fatigue.",
        },
      ],
    },
    pixelTracking: {
      id: "pixel-tracking",
      title: "Pixel and Conversion Tracking Details",
      items: [
        {
          title: "Meta Pixel & Conversions API Setup Assistance",
          description:
            "Support configuring both browser-side Pixel and server-side Conversions API for stronger attribution.",
        },
        {
          title: "Advanced Conversion Tracking",
          description:
            "Track multi-step funnel events, lead quality, and purchase conversions.",
        },
      ],
    },
    monitoringOptimization: {
      id: "monitoring-optimization",
      title: "Campaign Monitoring and Optimization",
      items: [
        {
          title: "Regular Monitoring & Campaign Budget Optimization",
          description:
            "Continuous monitoring, CBO tuning, and performance-driven scaling.",
        },
        {
          title: "Dedicated Account Manager",
          description:
            "Work directly with a dedicated account manager overseeing your Meta Ads strategy.",
        },
      ],
    },
    reportingAnalytics: {
      id: "reporting-analytics",
      title: "Reporting and Analytics",
      items: [
        {
          title: "Detailed Performance Reports & Analysis",
          description:
            "Customized executive reporting covering funnel metrics, creative performance, and optimization insights.",
        },
      ],
    },
    importantConditions: metaAdsConditions,
    faq: [
      {
        question: "What is Conversions API assistance in CUSTOM – Meta Ads Performance?",
        answer:
          "Alongside the Meta Pixel, we assist with Conversions API setup so conversion events are tracked more reliably across browser privacy restrictions.",
      },
      {
        question: "Do you guarantee ROAS or a fixed number of leads?",
        answer:
          "No. Advertising performance depends on ad budget, market competition, audience, creatives, and landing pages. Leads, sales, clicks, and ROAS cannot be guaranteed.",
      },
      {
        question: "What determines the final price above ₹14,999/month?",
        answer:
          "Final management pricing depends on campaign count, monthly creative volume, and funnel complexity.",
      },
    ],
    cta: {
      heading: "Build Your Custom Meta Ads Performance Strategy",
      subtitle:
        "Starting at ₹14,999/month management fee. Contact our team for a custom quotation.",
      primaryLabel: "Get Started",
      primaryHref: "/#request-quote",
      secondaryLabel: "Contact Us",
      secondaryHref: "/#request-quote",
    },
  },
};

export const metaAdsSlugs: MetaAdsSlug[] = ["basic", "premium", "custom"];
