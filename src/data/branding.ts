import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";

export interface BrandingPackageSection {
  title: string;
  billingBadge: string;
  features: string[];
}

export interface BrandingPackageTier {
  id: "basic" | "premium" | "custom";
  name: string;
  tagline: string;
  badge?: string;
  isPopular?: boolean;
  displayPrice?: string;
  /**
   * Configurable pricing fields.
   * Leave `oneTimePrice` / `monthlyPrice` as `null` until exact prices are finalized,
   * or set strings such as "$999" / "$499/mo".
   */
  pricing: {
    oneTimeLabel: string;
    oneTimePrice: string | null;
    monthlyLabel: string;
    monthlyPrice: string | null;
    fallbackLabel: string;
    note: string;
  };
  ctaLabel: string;
  ctaHref: string;
  highlights: string[];
  sections: BrandingPackageSection[];
}

export interface BrandingComparisonRow {
  feature: string;
  basic: boolean | string;
  premium: boolean | string;
  custom: boolean | string;
}

export interface BrandingComparisonCategory {
  id: string;
  title: string;
  rows: BrandingComparisonRow[];
}

export interface BrandingImportantNote {
  title: string;
  description: string;
}

export interface BrandingPageData {
  canonicalPath: string;
  metadata: Metadata;
  breadcrumb: BreadcrumbItem[];
  hero: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    intro: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    highlights: string[];
  };
  pricingSection: {
    eyebrow?: string;
    heading: string;
    subtitle: string;
    billingClarification: string;
  };
  packages: BrandingPackageTier[];
  whatsIncluded: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  comparison: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    categories: BrandingComparisonCategory[];
  };
  importantNotes: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    notes: BrandingImportantNote[];
  };
  faq: {
    heading: string;
    intro: string;
    items: ServiceFaqItem[];
  };
  ctaSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    formTitle: string;
    benefits: string[];
  };
}

export const brandingPageData: BrandingPageData = {
  canonicalPath: "/branding",
  metadata: {
    title: "All-in-One Business Branding Packages | Build Your Brand & Grow",
    description:
      "Complete business branding solutions combining website development, SEO, and social media marketing. Explore Basic, Premium, and Custom Enterprise packages.",
    alternates: {
      canonical: "/branding",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Branding" },
  ],
  hero: {
    eyebrow: "All-in-One Business Packages",
    heading: "Build Your Brand. Grow Your Business.",
    subtitle:
      "Everything your business needs to establish a strong online presence, attract customers, and grow digitally.",
    intro:
      "We provide complete business solutions combining website development, search engine optimization (SEO), and social media marketing into unified growth packages—so you never have to coordinate multiple agencies.",
    primaryCta: {
      label: "Explore Packages",
      href: "#pricing-packages",
    },
    secondaryCta: {
      label: "Request a Custom Quote",
      href: "/#request-quote",
    },
    highlights: [
      "Website Development + SEO + Social Media",
      "Transparent One-Time vs. Monthly Structure",
      "Scalable Plans for Startups to Enterprises",
    ],
  },
  pricingSection: {
    heading: "Choose the Right Branding & Growth Package",
    subtitle:
      "Each package clearly separates one-time website development from recurring monthly SEO, social media, and advertising management.",
    billingClarification:
      "Website development is a one-time setup deliverable. SEO, Social Media Marketing, and Ad Management run on a recurring monthly basis.",
  },
  packages: [
    {
      id: "basic",
      name: "Basic – Business Starter",
      displayPrice: "₹15,000",
      tagline:
        "Ideal for new businesses and local brands launching a credible digital footprint.",
      pricing: {
        oneTimeLabel: "Website Development (One-Time)",
        oneTimePrice: null,
        monthlyLabel: "SEO & Social Media (Monthly)",
        monthlyPrice: null,
        fallbackLabel: "Custom Quote",
        note: "One-time website setup + monthly marketing",
      },
      ctaLabel: "See More",
      ctaHref: "/branding/basic",
      highlights: [
        "1 Professional Business Website (Up to 5 Pages)",
        "1 Domain Registration, Shared Hosting (5 GB SSD), SSL & Weekly Backup",
        "Keyword Research (5 Keywords) & On-Page SEO",
        "2 Social Platforms (Facebook + Instagram) — 8 Posts & 2 Reels/mo",
        "1 Month Free Technical Support & Basic Security Setup",
      ],
      sections: [
        {
          title: "Website Development",
          billingBadge: "One-Time",
          features: [
            "1 Professional Business Website",
            "Maximum 5 Pages",
            "Responsive Design",
            "Basic UI/UX Design",
            "Contact Form Integration",
          ],
        },
        {
          title: "SEO",
          billingBadge: "Monthly",
          features: [
            "Keyword Research – 5 Keywords",
            "On-Page SEO for all 5 pages",
            "Meta Title & Description Optimization",
            "Image Alt Text Optimization",
            "Heading Structure Optimization",
            "Google Search Console Setup",
            "Google Analytics Setup",
            "Google Business Profile Setup",
            "1 SEO Blog Article per Month",
            "Monthly SEO Report",
          ],
        },
        {
          title: "Social Media Marketing",
          billingBadge: "Monthly",
          features: [
            "2 Platforms (Facebook + Instagram)",
            "8 Posts per Month",
            "2 Reels per Month",
            "Captions & Hashtag Research",
            "Profile Optimization",
            "Post Scheduling",
            "Monthly Performance Report",
          ],
        },
        {
          title: "Support",
          billingBadge: "Included",
          features: [
            "1 Month Free Technical Support",
            "Basic Security Setup",
          ],
        },
        {
          title: "Domain & Hosting",
          billingBadge: "Included",
          features: [
            "1 Domain Registration",
            "Shared Web Hosting",
            "5 GB SSD Storage",
            "Standard Bandwidth",
            "1–2 Professional Email Accounts",
            "SSL Certificate",
            "Weekly Website Backup",
            "Basic Hosting Support",
          ],
        },
      ],
    },
    {
      id: "premium",
      name: "Premium – Business Growth",
      displayPrice: "₹25,000",
      tagline:
        "Built for growing businesses ready to scale organic rankings, content, and paid reach.",
      badge: "Most Popular",
      isPopular: true,
      pricing: {
        oneTimeLabel: "Website Development (One-Time)",
        oneTimePrice: null,
        monthlyLabel: "SEO & Social Media (Monthly)",
        monthlyPrice: null,
        fallbackLabel: "Custom Quote",
        note: "One-time website setup + monthly marketing",
      },
      ctaLabel: "See More",
      ctaHref: "/branding/premium",
      highlights: [
        "1 Custom Website (Up to 12 Pages) with Admin & Blog",
        "1 Domain, Managed Hosting (20 GB SSD), Up to 5 Emails, SSL & Daily Backup",
        "15 Keywords, Technical SEO Audit & 4 Backlinks/mo",
        "3 Platforms (Instagram, Facebook, LinkedIn) — 12 Posts, 4 Reels & 4 Stories/mo",
        "3 Months Free Technical Support & 4 Website Design Revisions",
      ],
      sections: [
        {
          title: "Website Development",
          billingBadge: "One-Time",
          features: [
            "1 Professional Custom Website",
            "Maximum 12 Pages",
            "Premium UI/UX Design",
            "Responsive Design",
            "Contact Forms & WhatsApp Integration",
            "Admin Dashboard",
            "Blog Integration",
            "Basic API Integration",
            "Speed Optimization",
          ],
        },
        {
          title: "SEO",
          billingBadge: "Monthly",
          features: [
            "Keyword Research – 15 Keywords",
            "Complete On-Page SEO",
            "Technical SEO Audit",
            "Internal Linking",
            "Image SEO",
            "4 SEO Blog Articles per Month",
            "4 Quality Backlink Placements per Month",
            "Competitor Analysis",
            "Google Search Console Monitoring",
            "Google Analytics Monitoring",
            "Local SEO",
            "Monthly SEO Report",
          ],
        },
        {
          title: "Social Media Marketing",
          billingBadge: "Monthly",
          features: [
            "3 Platforms (Instagram, Facebook, LinkedIn)",
            "12 Posts per Month",
            "4 Reels per Month",
            "4 Stories per Month",
            "Content Calendar",
            "Captions & Hashtag Research",
            "Profile Optimization",
            "Basic Community Management",
            "Monthly Analytics Report",
          ],
        },
        {
          title: "Support & Revisions",
          billingBadge: "Included",
          features: [
            "3 Months Free Technical Support",
            "4 Website Design Revisions",
          ],
        },
        {
          title: "Domain & Hosting",
          billingBadge: "Included",
          features: [
            "1 Domain Registration",
            "Premium Shared / Managed Hosting",
            "20 GB SSD Storage",
            "Higher Bandwidth Allocation",
            "Up to 5 Professional Email Accounts",
            "SSL Certificate",
            "Daily Website Backup",
            "Enhanced Website Performance",
            "Server-side Caching (where supported)",
            "Priority Hosting Support",
          ],
        },
      ],
    },
    {
      id: "custom",
      name: "Custom – Enterprise Solutions",
      displayPrice: "₹40,000",
      tagline:
        "Tailored software, full-funnel SEO, multi-platform social, and omnichannel paid acquisition.",
      pricing: {
        oneTimeLabel: "Custom Web / Software Build (One-Time)",
        oneTimePrice: null,
        monthlyLabel: "Enterprise Marketing & Support (Monthly)",
        monthlyPrice: null,
        fallbackLabel: "Tailored Quote",
        note: "Custom website/software + monthly marketing",
      },
      ctaLabel: "See More",
      ctaHref: "/branding/custom",
      highlights: [
        "Fully Custom Website / Web App with Database, API & Payment Gateway",
        "Custom Domain, VPS/Cloud/Dedicated Hosting, Automated Backups & Monitoring",
        "Custom Keyword Strategy, Advanced Technical & International SEO",
        "All Major Social Platforms — 20+ Posts, 8+ Reels & Influencer Coordination",
        "Google Ads, Retargeting & Dedicated Account Manager",
      ],
      sections: [
        {
          title: "Website & Software Development",
          billingBadge: "One-Time / Custom",
          features: [
            "Fully Custom Website / Web Application",
            "Custom Number of Pages",
            "Custom UI/UX Design",
            "Admin Dashboard",
            "Database Integration",
            "API & Third-Party Integrations",
            "Payment Gateway Integration",
            "Advanced Security",
            "Performance Optimization",
          ],
        },
        {
          title: "Advanced SEO",
          billingBadge: "Monthly",
          features: [
            "Custom Keyword Strategy",
            "Advanced Technical SEO",
            "Competitor Research",
            "Content Marketing Strategy",
            "Blog & Article Creation",
            "Quality Link Building",
            "Local / National / International SEO",
            "Conversion Rate Optimization",
            "Detailed SEO Reporting",
          ],
        },
        {
          title: "Social Media Marketing",
          billingBadge: "Monthly",
          features: [
            "All Major Social Media Platforms",
            "Custom Social Media Strategy",
            "20+ Posts per Month",
            "8+ Reels per Month",
            "Stories & Campaign Creatives",
            "Community Management",
            "Influencer Marketing Coordination",
            "Social Media Analytics",
          ],
        },
        {
          title: "Advertising & Support",
          billingBadge: "Monthly + Dedicated",
          features: [
            "Google Ads Management",
            "Retargeting Campaigns",
            "Conversion Tracking",
            "Dedicated Account Manager",
            "Priority Technical Support",
            "Custom Monthly Reporting",
          ],
        },
        {
          title: "Domain & Hosting",
          billingBadge: "Included",
          features: [
            "Custom Domain Registration",
            "VPS / Cloud / Dedicated Hosting",
            "Custom Storage Allocation",
            "Scalable Bandwidth",
            "Multiple Professional Email Accounts",
            "SSL Certificate",
            "Automated Backup Strategy",
            "Advanced Server Configuration",
            "Database Backup & Management",
            "Server Monitoring",
            "Dedicated Technical Support",
          ],
        },
      ],
    },
  ],
  whatsIncluded: {
    eyebrow: "Complete Breakdown",
    heading: "What's Included in Every Package?",
    subtitle:
      "Inspect the exact deliverables across Website Development, SEO, Social Media Marketing, and Advertising & Support for each tier.",
  },
  comparison: {
    eyebrow: "Side-by-Side Comparison",
    heading: "Package Comparison Table",
    subtitle:
      "Compare deliverables across Basic, Premium, and Custom Enterprise packages to find the right fit for your business stage.",
    categories: [
      {
        id: "website-dev",
        title: "Website & Software Development (One-Time)",
        rows: [
          {
            feature: "Website Type",
            basic: "Professional Business Website",
            premium: "Professional Custom Website",
            custom: "Custom Website / Web App",
          },
          {
            feature: "Number of Pages",
            basic: "Max 5 Pages",
            premium: "Max 12 Pages",
            custom: "Custom Number of Pages",
          },
          {
            feature: "UI/UX Design",
            basic: "Basic UI/UX Design",
            premium: "Premium UI/UX Design",
            custom: "Custom UI/UX Design",
          },
          {
            feature: "Responsive Design",
            basic: true,
            premium: true,
            custom: true,
          },
          {
            feature: "Contact Form Integration",
            basic: true,
            premium: true,
            custom: true,
          },
          {
            feature: "WhatsApp Integration",
            basic: false,
            premium: true,
            custom: true,
          },
          {
            feature: "Google Maps Integration",
            basic: false,
            premium: true,
            custom: true,
          },
          {
            feature: "Admin Dashboard & Blog Integration",
            basic: false,
            premium: true,
            custom: true,
          },
          {
            feature: "API & Third-Party Integrations",
            basic: false,
            premium: "Basic API Integration",
            custom: "Full API & Third-Party",
          },
          {
            feature: "Database & Payment Gateway Integration",
            basic: false,
            premium: false,
            custom: true,
          },
          {
            feature: "Speed & Performance Optimization",
            basic: "Standard",
            premium: "Speed Optimization",
            custom: "Advanced Optimization",
          },
        ],
      },
      {
        id: "domain-hosting",
        title: "Domain & Web Hosting",
        rows: [
          {
            feature: "Domain Registration",
            basic: "1 Domain Registration",
            premium: "1 Domain Registration",
            custom: "Custom Domain Registration",
          },
          {
            feature: "Hosting Type",
            basic: "Shared Web Hosting",
            premium: "Premium Shared / Managed Hosting",
            custom: "VPS / Cloud / Dedicated Hosting",
          },
          {
            feature: "Storage",
            basic: "5 GB SSD Storage",
            premium: "20 GB SSD Storage",
            custom: "Custom Storage Allocation",
          },
          {
            feature: "Bandwidth",
            basic: "Standard Bandwidth",
            premium: "Higher Bandwidth Allocation",
            custom: "Scalable Bandwidth",
          },
          {
            feature: "Professional Email Accounts",
            basic: "1–2 Accounts",
            premium: "Up to 5 Accounts",
            custom: "Multiple Accounts",
          },
          {
            feature: "SSL Certificate",
            basic: true,
            premium: true,
            custom: true,
          },
          {
            feature: "Backup Frequency",
            basic: "Weekly Website Backup",
            premium: "Daily Website Backup",
            custom: "Automated Backup Strategy",
          },
          {
            feature: "Hosting Support",
            basic: "Basic Hosting Support",
            premium: "Priority Hosting Support",
            custom: "Dedicated Technical Support",
          },
        ],
      },
      {
        id: "seo-monthly",
        title: "Search Engine Optimization — SEO (Monthly)",
        rows: [
          {
            feature: "Keyword Research",
            basic: "5 Keywords",
            premium: "15 Keywords",
            custom: "Custom Strategy",
          },
          {
            feature: "On-Page SEO & Meta Optimization",
            basic: "All 5 Pages",
            premium: "Complete On-Page SEO",
            custom: "Full-Site & CRO",
          },
          {
            feature: "Technical SEO Audit & Internal Linking",
            basic: false,
            premium: true,
            custom: "Advanced Technical SEO",
          },
          {
            feature: "Google Search Console & Analytics",
            basic: "Initial Setup",
            premium: "Ongoing Monitoring",
            custom: "Advanced Tracking & CRO",
          },
          {
            feature: "Google Business Profile / Local SEO",
            basic: "GBP Setup",
            premium: "Local SEO",
            custom: "Local / National / International",
          },
          {
            feature: "SEO Blog Articles per Month",
            basic: "1 Article / mo",
            premium: "4 Articles / mo",
            custom: "Custom Content Strategy",
          },
          {
            feature: "Quality Backlink Placements",
            basic: false,
            premium: "4 Placements / mo",
            custom: "Quality Link Building",
          },
          {
            feature: "Competitor Analysis",
            basic: false,
            premium: true,
            custom: true,
          },
          {
            feature: "SEO Reporting",
            basic: "Monthly Report",
            premium: "Monthly Report",
            custom: "Detailed Custom Reporting",
          },
        ],
      },
      {
        id: "smm-monthly",
        title: "Social Media Marketing (Monthly)",
        rows: [
          {
            feature: "Platforms Covered",
            basic: "2 (Facebook + Instagram)",
            premium: "3 (Instagram, Facebook, LinkedIn)",
            custom: "All Major Platforms",
          },
          {
            feature: "Posts per Month",
            basic: "8 Posts / mo",
            premium: "12 Posts / mo",
            custom: "20+ Posts / mo",
          },
          {
            feature: "Reels per Month",
            basic: "2 Reels / mo",
            premium: "4 Reels / mo",
            custom: "8+ Reels / mo",
          },
          {
            feature: "Stories & Campaign Creatives",
            basic: false,
            premium: "4 Stories / mo",
            custom: "Stories & Campaign Creatives",
          },
          {
            feature: "Content Calendar & Community Management",
            basic: "Scheduling & Captions",
            premium: "Calendar & Basic Community",
            custom: "Full Strategy & Community",
          },
          {
            feature: "Influencer Marketing Coordination",
            basic: false,
            premium: false,
            custom: true,
          },
          {
            feature: "Social Media Reporting",
            basic: "Monthly Performance",
            premium: "Monthly Analytics",
            custom: "Social Media Analytics",
          },
        ],
      },
      {
        id: "ads-support",
        title: "Advertising & Support",
        rows: [
          {
            feature: "Google Ads & Conversion Tracking",
            basic: false,
            premium: false,
            custom: true,
          },
          {
            feature: "Website Design Revisions",
            basic: false,
            premium: "4 Revisions",
            custom: "Custom / Iterative",
          },
          {
            feature: "Technical Support",
            basic: "1 Month Free",
            premium: "3 Months Free",
            custom: "Priority Technical Support",
          },
          {
            feature: "Security Setup",
            basic: "Basic Security Setup",
            premium: "Standard Security",
            custom: "Advanced Security",
          },
          {
            feature: "Dedicated Account Manager",
            basic: false,
            premium: false,
            custom: true,
          },
        ],
      },
    ],
  },
  importantNotes: {
    eyebrow: "Good to Know",
    heading: "Important Notes",
    subtitle:
      "Clear expectations so your project launches smoothly with zero hidden surprises.",
    notes: [
      {
        title: "One-Time Website vs. Monthly Marketing",
        description:
          "Website development is billed as a one-time setup deliverable. SEO, Social Media Marketing, and Paid Advertising management are recurring monthly services designed for compounding growth.",
      },
      {
        title: "Ad Spend & Third-Party Licenses",
        description:
          "Paid media budgets for Google Ads and premium third-party software/API subscriptions are billed directly at actual cost unless specified in a custom agreement.",
      },
      {
        title: "Flexible Pricing & Custom Scoping",
        description:
          "Package rates are tailored to your business size, industry competition, and target regions. Request a quote to receive an exact breakdown for your one-time build and monthly retainer.",
      },
      {
        title: "Revisions & Timeline",
        description:
          "Website design revisions (4 in Premium) are included during the build phase. Typical launch timelines are 2–3 weeks for Business Starter and 3–5 weeks for Business Growth.",
      },
    ],
  },
  faq: {
    heading: "Frequently Asked Questions",
    intro:
      "Answers to common questions about our all-in-one Branding, Website Development, SEO, and Social Media packages.",
    items: [
      {
        question:
          "How does the one-time website fee differ from monthly marketing?",
        answer:
          "Your website design and development is a one-time project deliverable. Once your site is built and launched, ongoing SEO, blog writing, link building, social media posting, and ad campaign management run on a recurring monthly plan to keep traffic and leads growing.",
      },
      {
        question:
          "Can I upgrade from Basic – Business Starter to Premium – Business Growth later?",
        answer:
          "Yes. You can start with the Basic Business Starter package and seamlessly upgrade your website pages, keyword targets, social platforms, and ad management to Premium or a Custom Enterprise plan as your business grows.",
      },
      {
        question:
          "What if I already have a website and only need SEO or Social Media?",
        answer:
          "If you already have a website, we can audit your existing site and customize a monthly SEO and Social Media Marketing package, or refresh key landing pages under a Custom scope.",
      },
      {
        question:
          "Are paid ad budgets included in Premium and Custom packages?",
        answer:
          "Campaign management, ad creative design, and conversion tracking are included in the package scope. Your actual advertising spend on Meta or Google is paid directly to the ad platform based on your chosen monthly budget.",
      },
      {
        question: "How long does it take to launch my website and start marketing?",
        answer:
          "Business Starter websites typically launch within 2–3 weeks, while Business Growth custom sites launch in 3–5 weeks. Keyword research, Google Business Profile optimization, and social media calendar planning begin in week one so marketing starts immediately upon launch.",
      },
    ],
  },
  ctaSection: {
    eyebrow: "Ready to Launch?",
    heading: "Get Your Custom Branding & Growth Proposal",
    subtitle:
      "Tell us which package fits your goals—Basic, Premium, or Custom Enterprise—and our team will send a tailored proposal and pricing breakdown.",
    formTitle: "Request Your Branding Quote",
    benefits: [
      "Complete website + SEO + social media roadmap",
      "Clear breakdown of one-time build vs. monthly retainer",
      "No-obligation consultation with our strategy team",
    ],
  },
};
