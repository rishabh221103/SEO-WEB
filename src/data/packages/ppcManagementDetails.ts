import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";
import { ppcImportantTerms } from "./ppcManagementPlans";

export type PpcManagementSlug = "basic" | "premium" | "custom";

export interface PpcDetailItem {
  title: string;
  description: string;
}

export interface PpcDetailSection {
  id: string;
  title: string;
  subtitle?: string;
  items: PpcDetailItem[];
}

export interface PpcManagementDetailData {
  slug: PpcManagementSlug;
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
    priceNote?: string;
    targetAudience: string;
    description: string;
    highlights: string[];
  };
  googleAdsSetup: PpcDetailSection;
  keywordResearch: PpcDetailSection;
  adCreation: PpcDetailSection;
  campaignManagement: PpcDetailSection;
  bidAndBudget: PpcDetailSection;
  conversionTracking: PpcDetailSection;
  reportingAndAnalytics: PpcDetailSection;
  monthlyDeliverables: {
    category: string;
    items: string[];
  }[];
  importantNotes: string[];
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

export const ppcManagementDetails: Record<
  PpcManagementSlug,
  PpcManagementDetailData
> = {
  basic: {
    slug: "basic",
    canonicalPath: "/packages/ppc-management/basic",
    metadata: {
      title: "Basic – PPC Starter (₹3,999/mo) | Google Ads Management",
      description:
        "Start advertising your business with professionally managed Google Search campaigns: 1 Search campaign, up to 10 keywords, 3 ad variations, and weekly monitoring.",
      alternates: { canonical: "/packages/ppc-management/basic" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "PPC Management Packages", href: "/packages/ppc-management" },
      { label: "Basic – PPC Starter" },
    ],
    overview: {
      packageLabel: "Basic Package",
      title: "Basic – PPC Starter",
      price: "₹3,999",
      billingCycle: "/ Month",
      targetAudience:
        "Small businesses and startups looking to start advertising through Google Ads.",
      description:
        "Start advertising your business with professionally managed Google Search campaigns structured to capture high-intent local or niche searches efficiently.",
      highlights: [
        "Google Ads Account Setup / Basic Audit & 1 Search Campaign",
        "Up to 10 Relevant Keywords & Negative Keyword Setup",
        "Up to 3 Search Ad Variations & Ad Extensions",
        "Weekly Monitoring, Basic Conversion Tracking & Monthly Report",
      ],
    },
    googleAdsSetup: {
      id: "google-ads-setup",
      title: "Google Ads Setup",
      subtitle:
        "Clean campaign foundation so your ads reach relevant searchers in your target service area.",
      items: [
        {
          title: "Google Ads Account Setup / Basic Account Audit",
          description:
            "Create a structured Google Ads account or review an existing account for immediate configuration gaps.",
        },
        {
          title: "1 Google Search Ads Campaign",
          description:
            "Launch one focused Search campaign built around your core product or service offering.",
        },
        {
          title: "Campaign Objective Selection",
          description:
            "Align campaign settings with your primary business goal such as website traffic or lead inquiries.",
        },
        {
          title: "Basic Campaign Configuration",
          description:
            "Configure search network settings, ad rotation, and foundational delivery controls.",
        },
        {
          title: "Location Targeting",
          description:
            "Target the exact cities, regions, or service radius where your customers are located.",
        },
        {
          title: "Basic Audience Targeting",
          description:
            "Layer relevant audience signals to refine who sees your Search ads.",
        },
      ],
    },
    keywordResearch: {
      id: "keyword-research",
      title: "Keyword Research",
      subtitle:
        "Focused keyword selection to put your budget behind commercial search intent.",
      items: [
        {
          title: "Research Up to 10 Relevant Keywords",
          description:
            "Identify up to 10 high-relevance keywords aligned with what prospective buyers actually search.",
        },
        {
          title: "Basic Keyword Analysis",
          description:
            "Evaluate keyword relevance, search demand, and match-type suitability.",
        },
        {
          title: "Search Intent Research",
          description:
            "Prioritize terms indicating active buying or inquiry intent over broad research queries.",
        },
        {
          title: "Negative Keyword Identification",
          description:
            "Build an initial negative keyword list to block irrelevant clicks and preserve budget.",
        },
      ],
    },
    adCreation: {
      id: "ad-creation",
      title: "Ad Copywriting and Creation",
      subtitle:
        "Clear, compelling Search ads designed to earn qualified clicks.",
      items: [
        {
          title: "Up to 3 Search Ad Variations",
          description:
            "Write and launch up to three ad variations to compare messaging angles.",
        },
        {
          title: "Ad Headlines & Description Writing",
          description:
            "Craft keyword-relevant headlines and benefit-focused descriptions tailored to searchers.",
        },
        {
          title: "Relevant Call-to-Action Selection",
          description:
            "Include clear CTAs encouraging prospects to call, inquire, or request a quote.",
        },
        {
          title: "Ad Extensions / Assets Setup",
          description:
            "Configure sitelinks, callouts, or call assets to expand ad visibility in search results.",
        },
      ],
    },
    campaignManagement: {
      id: "campaign-management",
      title: "Campaign Management",
      subtitle:
        "Consistent weekly oversight to keep search terms clean and relevant.",
      items: [
        {
          title: "Weekly Campaign Monitoring",
          description:
            "Review campaign health, impression share, and spend pacing every week.",
        },
        {
          title: "Search Terms Monitoring",
          description:
            "Inspect actual search queries triggering your ads to spot wasted spend.",
        },
        {
          title: "Negative Keyword Updates",
          description:
            "Continuously add irrelevant search terms to your negative keyword list.",
        },
      ],
    },
    bidAndBudget: {
      id: "bid-budget-optimization",
      title: "Bid and Budget Optimization",
      items: [
        {
          title: "Basic Bid Optimization",
          description:
            "Adjust bids on core keywords to balance visibility and cost per click.",
        },
        {
          title: "Basic Budget Monitoring",
          description:
            "Track daily and monthly ad spend pacing to stay aligned with your set Google Ads budget.",
        },
      ],
    },
    conversionTracking: {
      id: "conversion-tracking",
      title: "Conversion Tracking",
      items: [
        {
          title: "Basic Conversion Tracking Setup",
          description:
            "Configure foundational conversion tracking (such as form submissions or key button clicks) in Google Ads.",
        },
        {
          title: "Google Ads Performance Monitoring",
          description:
            "Track campaign-level activity to see which keywords and ads drive actions.",
        },
      ],
    },
    reportingAndAnalytics: {
      id: "reporting-analytics",
      title: "Reporting and Analytics",
      items: [
        {
          title: "Monthly Performance Report",
          description:
            "Clear monthly summary of your Google Search campaign performance.",
        },
        {
          title: "Clicks, Impressions and CTR Analysis",
          description:
            "Review how often your ads appeared, click volume, and click-through rate trends.",
        },
      ],
    },
    monthlyDeliverables: [
      {
        category: "Campaign & Keyword Deliverables",
        items: [
          "1 Google Search Ads Campaign",
          "Up to 10 Researched Keywords",
          "Up to 3 Search Ad Variations + Ad Extensions",
          "Location & Basic Audience Targeting",
        ],
      },
      {
        category: "Optimization & Reporting Deliverables",
        items: [
          "Weekly Campaign & Search Terms Monitoring",
          "Basic Bid & Budget Monitoring + Negative Keyword Updates",
          "Basic Conversion Tracking Setup",
          "Monthly Performance Report (Clicks, Impressions, CTR)",
        ],
      },
    ],
    importantNotes: ppcImportantTerms,
    faq: [
      {
        question: "Is Basic – PPC Starter enough for a local business?",
        answer:
          "Yes. With 1 focused Google Search campaign, location targeting, up to 10 high-intent keywords, and weekly monitoring, it is ideal for startups and local businesses starting on Google Ads.",
      },
      {
        question: "Does ₹3,999 include my Google Ads click budget?",
        answer:
          "No. ₹3,999/month covers campaign setup, management, and reporting. Your actual Google Ads spend is paid directly to Google.",
      },
      {
        question: "Can I upgrade to Premium – PPC Growth later?",
        answer:
          "Yes, you can upgrade anytime to add a second Search campaign, a Display campaign, GA4 + GTM tracking, and 2–3x weekly monitoring.",
      },
    ],
    cta: {
      heading: "Launch Your Google Search Campaign",
      subtitle:
        "Get started with Basic – PPC Starter (₹3,999/month) or request a custom quote.",
      primaryLabel: "Get Started",
      primaryHref: "/#contact-quote",
      secondaryLabel: "Request a Quote",
      secondaryHref: "/#contact-quote",
    },
  },

  premium: {
    slug: "premium",
    canonicalPath: "/packages/ppc-management/premium",
    metadata: {
      title: "Premium – PPC Growth (₹7,999/mo) | Google Ads Management",
      description:
        "Improve campaign performance with 2 Google Search campaigns, 1 Display campaign, up to 25 keywords, 8 ad variations, GA4 & GTM tracking, and 2–3x weekly monitoring.",
      alternates: { canonical: "/packages/ppc-management/premium" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "PPC Management Packages", href: "/packages/ppc-management" },
      { label: "Premium – PPC Growth" },
    ],
    overview: {
      badge: "Most Popular",
      packageLabel: "Premium Package",
      title: "Premium – PPC Growth",
      price: "₹7,999",
      billingCycle: "/ Month",
      targetAudience:
        "Businesses looking to generate more leads, improve campaign performance, and expand their paid advertising activities.",
      description:
        "Expand beyond a single Search campaign with multi-campaign Google Search & Display coverage, A/B ad testing, GA4 + GTM conversion tracking, and active monitoring 2–3 times per week.",
      highlights: [
        "Up to 2 Google Search Campaigns + 1 Google Display Campaign",
        "Up to 25 Keywords, Competitor Research & Keyword Grouping",
        "Up to 8 Search Ad Variations & A/B Ad Copy Testing",
        "GA4 + GTM Conversion Tracking & 2–3x Weekly Monitoring",
      ],
    },
    googleAdsSetup: {
      id: "google-ads-setup",
      title: "Google Ads Setup",
      subtitle:
        "Structured multi-campaign setup combining high-intent Search with Google Display reach.",
      items: [
        {
          title: "Complete Google Ads Account Audit",
          description:
            "Thorough review of historical campaigns, wasted spend, Quality Score, and targeting structure.",
        },
        {
          title: "Up to 2 Google Search Ads Campaigns",
          description:
            "Segment distinct services or product lines into dedicated Search campaigns for tighter budget control.",
        },
        {
          title: "1 Google Display Ads Campaign",
          description:
            "Build brand visibility or basic remarketing touchpoints across the Google Display Network.",
        },
        {
          title: "Campaign Structure Planning",
          description:
            "Organize tightly themed ad groups so ad copy matches user search queries closely.",
        },
        {
          title: "Location, Audience & Device Targeting",
          description:
            "Refine geographic, audience, and device-level targeting based on where leads convert best.",
        },
        {
          title: "Ad Scheduling",
          description:
            "Run ads during your highest-converting hours and business days.",
        },
      ],
    },
    keywordResearch: {
      id: "keyword-research",
      title: "Keyword Research",
      subtitle:
        "Deeper keyword segmentation, competitor insights, and ongoing search term pruning.",
      items: [
        {
          title: "Research Up to 25 Relevant Keywords",
          description:
            "Map up to 25 commercial keywords across your two Google Search campaigns.",
        },
        {
          title: "Search Intent & Competitor Keyword Research",
          description:
            "Analyze competitor paid terms and focus budget on high-intent buyer searches.",
        },
        {
          title: "Keyword Grouping",
          description:
            "Group keywords into focused ad groups to improve ad relevance and Quality Score.",
        },
        {
          title: "Negative Keyword Strategy & Search Terms Analysis",
          description:
            "Proactively audit search term reports and maintain campaign-wide negative keyword lists.",
        },
      ],
    },
    adCreation: {
      id: "ad-creation",
      title: "Ad Copywriting and Creation",
      subtitle:
        "Iterative ad copy testing and Display creative coordination.",
      items: [
        {
          title: "Up to 8 Search Ad Variations",
          description:
            "Create up to 8 ad variations across ad groups to test headlines, offers, and value propositions.",
        },
        {
          title: "Professional Ad Copywriting & Optimization",
          description:
            "Refine headlines, descriptions, and CTAs based on CTR and conversion data.",
        },
        {
          title: "Ad Extensions / Assets",
          description:
            "Implement sitelinks, callouts, structured snippets, and call extensions.",
        },
        {
          title: "Display Ad Creative Coordination & A/B Testing",
          description:
            "Coordinate visual assets for your Display campaign and run ongoing A/B ad copy tests.",
        },
      ],
    },
    campaignManagement: {
      id: "campaign-management",
      title: "Campaign Management",
      subtitle:
        "Hands-on optimization 2–3 times every week.",
      items: [
        {
          title: "Campaign Monitoring 2–3 Times Per Week",
          description:
            "Frequent check-ins on search terms, ad performance, and conversion trends.",
        },
        {
          title: "Audience & Device Performance Analysis",
          description:
            "Evaluate which audiences and devices deliver the strongest lead quality.",
        },
        {
          title: "Campaign Performance Improvements",
          description:
            "Pause underperforming ads, refine targeting, and scale winning ad groups.",
        },
      ],
    },
    bidAndBudget: {
      id: "bid-budget-optimization",
      title: "Bid and Budget Optimization",
      items: [
        {
          title: "Bid Strategy Optimization",
          description:
            "Tune manual or automated Google Ads bid strategies aligned with your cost-per-lead goals.",
        },
        {
          title: "Budget Allocation Recommendations",
          description:
            "Recommend shifting budget toward top-performing campaigns and high-intent keywords.",
        },
      ],
    },
    conversionTracking: {
      id: "conversion-tracking",
      title: "Conversion Tracking",
      subtitle:
        "Full measurement across Google Ads, GA4, and Google Tag Manager.",
      items: [
        {
          title: "Google Ads Conversion Tracking & Lead Tracking",
          description:
            "Track form submissions, phone clicks, and key lead actions accurately.",
        },
        {
          title: "Google Analytics 4 Integration",
          description:
            "Link Google Ads with GA4 to analyze post-click engagement and attribution.",
        },
        {
          title: "Google Tag Manager Setup & Funnel Analysis",
          description:
            "Configure GTM event tags and review basic conversion funnel drop-offs.",
        },
      ],
    },
    reportingAndAnalytics: {
      id: "reporting-analytics",
      title: "Reporting and Analytics",
      items: [
        {
          title: "Monthly Performance Report",
          description:
            "Detailed monthly report covering clicks, impressions, CTR, CPC, and conversions.",
        },
        {
          title: "Campaign Optimization Recommendations",
          description:
            "Clear next-step recommendations for budget, keywords, and ad testing.",
        },
      ],
    },
    monthlyDeliverables: [
      {
        category: "Campaigns & Ad Assets",
        items: [
          "Up to 2 Google Search Ads Campaigns",
          "1 Google Display Ads Campaign",
          "Up to 25 Keywords & Negative Keyword Strategy",
          "Up to 8 Search Ad Variations & A/B Testing",
        ],
      },
      {
        category: "Tracking, Optimization & Reporting",
        items: [
          "Campaign Monitoring 2–3 Times Per Week",
          "GA4 Integration & Google Tag Manager Setup",
          "Bid Strategy & Budget Allocation Optimization",
          "Detailed Monthly Report (CTR, CPC, Conversions)",
        ],
      },
    ],
    importantNotes: ppcImportantTerms,
    faq: [
      {
        question: "Why is Premium – PPC Growth the most popular plan?",
        answer:
          "It combines 2 Google Search campaigns, 1 Display campaign, 25 researched keywords, 8 ad variations with A/B testing, GA4 + GTM conversion tracking, and 2–3x weekly optimization.",
      },
      {
        question: "Do you set up Google Analytics 4 and Google Tag Manager?",
        answer:
          "Yes. GA4 integration and Google Tag Manager lead conversion tracking are included in Premium – PPC Growth.",
      },
      {
        question: "Are landing page designs included?",
        answer:
          "No. Landing page development is not included unless separately agreed, though we provide optimization recommendations.",
      },
    ],
    cta: {
      heading: "Scale Qualified Leads with Premium PPC Growth",
      subtitle:
        "Get started with Premium – PPC Growth (₹7,999/month) or request a tailored quote.",
      primaryLabel: "Get Started",
      primaryHref: "/#contact-quote",
      secondaryLabel: "Request a Quote",
      secondaryHref: "/#contact-quote",
    },
  },

  custom: {
    slug: "custom",
    canonicalPath: "/packages/ppc-management/custom",
    metadata: {
      title: "Custom – PPC Performance Pro (Starting at ₹14,999/mo) | Google Ads",
      description:
        "Comprehensive Google Ads management: multiple Search, Display, YouTube, Remarketing & Performance Max campaigns, enhanced tracking, ROAS analysis, and dedicated account manager.",
      alternates: { canonical: "/packages/ppc-management/custom" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "PPC Management Packages", href: "/packages/ppc-management" },
      { label: "Custom – PPC Performance Pro" },
    ],
    overview: {
      packageLabel: "Custom Package",
      title: "Custom – PPC Performance Pro",
      pricePrefix: "Starting at",
      price: "₹14,999",
      billingCycle: "/ Month",
      priceNote: "Final quotation depends on campaign volume and scope.",
      targetAudience:
        "Established businesses and enterprises requiring comprehensive paid advertising strategies and multi-campaign management.",
      description:
        "Full-funnel Google Ads architecture spanning Search, Display, YouTube, Remarketing, and Performance Max—backed by enhanced conversion tracking, ROAS analysis, and a dedicated account manager.",
      highlights: [
        "Multiple Search, Display, YouTube, Remarketing & Performance Max",
        "Comprehensive Keyword & Competitor Advertising Analysis",
        "GA4, GTM, Enhanced Conversions & E-commerce / Lead Tracking",
        "Dedicated Account Manager, ROAS Analysis & Strategy Meetings",
      ],
    },
    googleAdsSetup: {
      id: "google-ads-setup",
      title: "Google Ads Setup",
      subtitle:
        "Enterprise-grade multi-campaign Google Ads architecture tailored to your funnel.",
      items: [
        {
          title: "Comprehensive Google Ads Account Audit",
          description:
            "Deep diagnostic audit of account structure, historical conversions, wasted spend, and scaling opportunities.",
        },
        {
          title: "Multiple Search & Google Display Campaigns",
          description:
            "Granular campaign segmentation across product lines, services, and regional markets.",
        },
        {
          title: "YouTube Advertising & Remarketing Campaigns",
          description:
            "Reach prospects with YouTube video ads and re-engage past visitors with structured remarketing lists.",
        },
        {
          title: "Performance Max Campaigns (where suitable)",
          description:
            "Deploy and monitor Performance Max campaigns when aligned with your asset quality and conversion volume.",
        },
        {
          title: "Custom Audience, Geographic & Demographic Targeting",
          description:
            "Precision audience layering across intent segments, locations, and demographics.",
        },
      ],
    },
    keywordResearch: {
      id: "keyword-research",
      title: "Keyword Research",
      subtitle:
        "Continuous keyword expansion, competitive intelligence, and search term governance.",
      items: [
        {
          title: "Comprehensive Keyword Research & Expansion Strategy",
          description:
            "Full-funnel keyword coverage across high-intent commercial, branded, and competitor-adjacent searches.",
        },
        {
          title: "Competitor Advertising Analysis",
          description:
            "Monitor competitor ad messaging, positioning, and keyword overlap.",
        },
        {
          title: "Advanced Negative Keyword Strategy",
          description:
            "Shared negative keyword lists and ongoing search term optimization to protect high ad budgets.",
        },
        {
          title: "Keyword Performance Tracking",
          description:
            "Track cost per conversion and click efficiency at the keyword level.",
        },
      ],
    },
    adCreation: {
      id: "ad-creation",
      title: "Ad Copywriting and Creation",
      subtitle:
        "Systematic creative testing across Search, Display, and YouTube.",
      items: [
        {
          title: "Custom Ad Copywriting & Multiple Ad Variations",
          description:
            "Bespoke ad copy tailored to each audience segment and campaign objective.",
        },
        {
          title: "Advanced Headline & Description Testing",
          description:
            "Structured A/B testing strategy to continuously lift CTR and conversion rates.",
        },
        {
          title: "Display Creative Coordination & YouTube Campaign Planning",
          description:
            "Coordinate Display assets and plan YouTube ad targeting and placements.",
        },
        {
          title: "CTA Optimization",
          description:
            "Align calls-to-action with each funnel stage from awareness to direct conversion.",
        },
      ],
    },
    campaignManagement: {
      id: "campaign-management",
      title: "Campaign Management",
      subtitle:
        "Proactive multi-campaign oversight and remarketing execution.",
      items: [
        {
          title: "Regular Campaign Monitoring",
          description:
            "Consistent monitoring across all active Search, Display, YouTube, and Remarketing campaigns.",
        },
        {
          title: "Audience & Remarketing Strategy",
          description:
            "Segment remarketing audiences by page depth and funnel behavior to improve conversion efficiency.",
        },
        {
          title: "Device & Location Optimization",
          description:
            "Adjust targeting and bid modifiers across top-performing regions and devices.",
        },
      ],
    },
    bidAndBudget: {
      id: "bid-budget-optimization",
      title: "Bid and Budget Optimization",
      items: [
        {
          title: "Advanced Bid Strategy Optimization",
          description:
            "Configure and tune target CPA, target ROAS, or conversion-focused bidding strategies.",
        },
        {
          title: "Budget Distribution Strategy",
          description:
            "Reallocate spend dynamically across campaigns based on marginal cost per conversion and ROAS.",
        },
      ],
    },
    conversionTracking: {
      id: "conversion-tracking",
      title: "Conversion Tracking",
      subtitle:
        "Advanced attribution across leads, e-commerce, and multi-step funnels.",
      items: [
        {
          title: "GA4 Integration & GTM Configuration",
          description:
            "Comprehensive event architecture across Google Analytics 4 and Google Tag Manager.",
        },
        {
          title: "Advanced & Enhanced Conversion Setup (where eligible)",
          description:
            "Implement enhanced conversions to improve measurement accuracy.",
        },
        {
          title: "Lead & E-commerce Conversion Tracking",
          description:
            "Track qualified leads, purchases, and revenue values (where applicable) plus funnel drop-offs.",
        },
      ],
    },
    reportingAndAnalytics: {
      id: "reporting-analytics",
      title: "Reporting and Analytics",
      items: [
        {
          title: "Detailed Performance & Campaign-Level Reports",
          description:
            "Granular reporting across CPC, CTR, conversion rate, cost per conversion, and ROAS (where applicable).",
        },
        {
          title: "Advertising Strategy Meetings & Dedicated Account Manager",
          description:
            "Work directly with a Dedicated Account Manager in regular strategy meetings to review ROI and next steps.",
        },
      ],
    },
    monthlyDeliverables: [
      {
        category: "Multi-Campaign Google Ads Scope",
        items: [
          "Multiple Google Search, Display & Remarketing Campaigns",
          "YouTube Advertising & Performance Max (where suitable)",
          "Custom Keyword Strategy & Advanced Negative Keywords",
          "Custom Ad Variations & A/B Testing Strategy",
        ],
      },
      {
        category: "Tracking, Strategy & Governance",
        items: [
          "GA4, GTM, Enhanced Conversions & Lead / E-commerce Tracking",
          "Advanced Bid Strategy & Budget Distribution",
          "Detailed Campaign-Level & ROAS Reporting",
          "Dedicated Account Manager & Regular Strategy Meetings",
        ],
      },
    ],
    importantNotes: ppcImportantTerms,
    faq: [
      {
        question: "What determines the final price for Custom – PPC Performance Pro?",
        answer:
          "Pricing starts at ₹14,999/month and scales depending on the number of Google Ads campaigns, target markets, YouTube/Display/Performance Max scope, and monthly ad spend.",
      },
      {
        question: "Do you handle YouTube Ads and Performance Max?",
        answer:
          "Yes. YouTube Advertising, Remarketing, Google Display, and Performance Max (where suitable) are supported in Custom – PPC Performance Pro.",
      },
      {
        question: "Do we keep ownership of our Google Ads account?",
        answer:
          "Yes. Clients always retain full ownership and administrative access to their Google Ads accounts.",
      },
    ],
    cta: {
      heading: "Request Your Custom PPC Performance Pro Strategy",
      subtitle:
        "Share your target markets and advertising goals to receive a tailored Google Ads roadmap and quotation.",
      primaryLabel: "Request a Custom Quote",
      primaryHref: "/#contact-quote",
      secondaryLabel: "Get Started",
      secondaryHref: "/#contact-quote",
    },
  },
};

export const ppcManagementSlugs: PpcManagementSlug[] = [
  "basic",
  "premium",
  "custom",
];
