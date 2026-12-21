import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";

export interface EcommerceSeoTier {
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

export interface EcommerceSeoComparisonRow {
  feature: string;
  basic: string;
  premium: string;
  custom: string;
}

export interface EcommerceSeoOverviewData {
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
  packages: EcommerceSeoTier[];
  comparison: {
    heading: string;
    subtitle: string;
    rows: EcommerceSeoComparisonRow[];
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

export const ecommerceSeoConditions: string[] = [
  "E-commerce SEO focuses on improving organic search visibility and product discoverability.",
  "Product and category optimization limits depend on the selected package.",
  "Website development, major theme changes, and custom functionality are not included unless separately agreed.",
  "Product information, pricing, inventory, and business details must be provided accurately by the client.",
  "Search rankings, traffic, and sales cannot be guaranteed.",
  "Technical recommendations requiring development work may need separate implementation.",
  "SEO results depend on competition, website condition, search engine updates, and other factors.",
];

export const ecommerceSeoOverviewData: EcommerceSeoOverviewData = {
  canonicalPath: "/packages/ecommerce-seo",
  metadata: {
    title: "E-commerce SEO Packages | Online Store & Product SEO Plans",
    description:
      "Grow your online store with strategic E-commerce SEO solutions. Optimize product pages, category pages, schema markup, and technical SEO.",
    alternates: {
      canonical: "/packages/ecommerce-seo",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "E-commerce SEO Packages" },
  ],
  hero: {
    heading: "E-commerce SEO Packages",
    subheading: "Grow Your Online Store with Powerful SEO Strategies",
    description:
      "Improve your online store's search visibility, attract potential buyers, and increase organic traffic with strategic E-commerce SEO solutions. From product page optimization to technical SEO, we help your online store reach more customers through search engines.",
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
      name: "BASIC – E-commerce SEO Starter",
      price: "₹4,999",
      billingCycle: "/month",
      shortDescription:
        "Suitable for small online stores that want to establish their organic search presence.",
      highlights: [
        "Basic E-commerce SEO Audit & Keyword Research (Up to 20)",
        "Up to 10 Product Page & 3 Category Page Optimizations",
        "Homepage SEO, Image ALT Text & Basic Internal Linking",
        "XML Sitemap Check, Search Console & Monthly Report",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/ecommerce-seo/basic",
    },
    {
      id: "premium",
      name: "PREMIUM – E-commerce SEO Growth",
      price: "₹9,999",
      billingCycle: "/month",
      shortDescription:
        "Suitable for growing online stores looking to improve product visibility and organic traffic.",
      badge: "Most Popular",
      isPopular: true,
      highlights: [
        "Detailed SEO Audit & Keyword Research (Up to 50 Keywords)",
        "Up to 30 Product Page & 10 Category Page Optimizations",
        "Product & Breadcrumb Schema Markup + Canonical Review",
        "Technical SEO, Competitor Analysis & Monthly Report",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/ecommerce-seo/premium",
    },
    {
      id: "custom",
      name: "CUSTOM – E-commerce SEO Advanced",
      pricePrefix: "Starting at",
      price: "₹19,999",
      billingCycle: "/month",
      shortDescription:
        "Suitable for large online stores, growing brands, and businesses with extensive product catalogs.",
      highlights: [
        "Large-Scale Product & Multiple Category Page Optimization",
        "Faceted Navigation SEO, Duplicate Content & Architecture",
        "Product, Breadcrumb & Review/Rating Schema (where eligible)",
        "Core Web Vitals, Blog Strategy & Detailed Custom Reports",
      ],
      ctaLabel: "See More",
      ctaHref: "/packages/ecommerce-seo/custom",
    },
  ],
  comparison: {
    heading: "Package Comparison Table",
    subtitle:
      "Compare product page limits, category optimizations, schema markup, and technical SEO depth across Basic, Premium, and Custom.",
    rows: [
      {
        feature: "SEO Audit",
        basic: "Basic",
        premium: "Detailed",
        custom: "Comprehensive",
      },
      {
        feature: "Keyword Research",
        basic: "20",
        premium: "50",
        custom: "Customized",
      },
      {
        feature: "Homepage Optimization",
        basic: "Yes",
        premium: "Yes",
        custom: "Yes",
      },
      {
        feature: "Product Pages",
        basic: "10",
        premium: "30",
        custom: "Large Catalog",
      },
      {
        feature: "Category Pages",
        basic: "3",
        premium: "10",
        custom: "Multiple",
      },
      {
        feature: "Meta Optimization",
        basic: "Basic",
        premium: "Advanced",
        custom: "Advanced",
      },
      {
        feature: "Product Image SEO",
        basic: "Basic",
        premium: "Advanced",
        custom: "Advanced",
      },
      {
        feature: "Internal Linking",
        basic: "Basic",
        premium: "Advanced",
        custom: "Advanced",
      },
      {
        feature: "Technical SEO",
        basic: "Basic",
        premium: "Detailed",
        custom: "Advanced",
      },
      {
        feature: "XML Sitemap",
        basic: "Check",
        premium: "Optimization",
        custom: "Advanced",
      },
      {
        feature: "Robots.txt",
        basic: "Review",
        premium: "Optimization",
        custom: "Advanced",
      },
      {
        feature: "Product Schema",
        basic: "Basic",
        premium: "Included",
        custom: "Advanced",
      },
      {
        feature: "Breadcrumb Schema",
        basic: "No",
        premium: "Included",
        custom: "Included",
      },
      {
        feature: "Competitor Analysis",
        basic: "No",
        premium: "Included",
        custom: "Advanced",
      },
      {
        feature: "Content Strategy",
        basic: "No",
        premium: "Recommendations",
        custom: "Customized",
      },
      {
        feature: "Core Web Vitals",
        basic: "No",
        premium: "Recommendations",
        custom: "Advanced Review",
      },
      {
        feature: "Performance Report",
        basic: "Monthly",
        premium: "Detailed Monthly",
        custom: "Customized Monthly",
      },
    ],
  },
  importantConditions: {
    heading: "Important Service Conditions",
    subtitle:
      "Clear expectations around catalog optimization limits, implementation scope, and search engine results.",
    items: ecommerceSeoConditions,
  },
  faq: {
    heading: "Frequently Asked Questions",
    intro:
      "Answers to common questions about our E-commerce SEO Packages.",
    items: [
      {
        question: "What is E-commerce SEO?",
        answer:
          "E-commerce SEO is the process of optimizing an online store's product pages, category pages, site architecture, and technical foundations so shoppers can find your products organically on search engines.",
      },
      {
        question: "How does SEO help an online store?",
        answer:
          "It increases organic product and category discoverability, attracts high-intent buyers actively searching for items you sell, and reduces reliance solely on paid ads.",
      },
      {
        question: "Do you optimize product pages?",
        answer:
          "Yes. Basic covers up to 10 product pages, Premium covers up to 30 product pages, and Custom covers large-scale product catalogs.",
      },
      {
        question: "Do you optimize category pages?",
        answer:
          "Yes. Basic includes up to 3 category page optimizations, Premium includes up to 10 category pages with content optimization, and Custom handles multiple category pages.",
      },
      {
        question: "What is product schema markup?",
        answer:
          "Product schema is structured data added to product pages so search engines can understand product names, pricing, availability, and eligible review/rating details.",
      },
      {
        question: "Can you optimize a large product catalog?",
        answer:
          "Yes. Our CUSTOM – E-commerce SEO Advanced package (starting at ₹19,999/month) is built specifically for large catalogs, faceted navigation reviews, and duplicate content analysis.",
      },
      {
        question: "Do you provide technical SEO?",
        answer:
          "Yes. All tiers include technical checks such as XML sitemaps and robots.txt, while Premium and Custom expand into canonical tag reviews, faceted navigation SEO, and Core Web Vitals recommendations.",
      },
      {
        question: "Can you work with Shopify and WooCommerce stores?",
        answer:
          "Yes. Our E-commerce SEO strategies work across major online store platforms including Shopify, WooCommerce, and custom e-commerce storefronts.",
      },
      {
        question: "How long does E-commerce SEO take to show improvements?",
        answer:
          "Technical and on-page fixes take effect over the first few weeks, while meaningful organic traffic and product ranking improvements typically build over 3 to 6 months depending on competition and catalog size.",
      },
      {
        question: "Do you guarantee organic traffic or sales?",
        answer:
          "No. Search rankings, organic traffic, and sales cannot be guaranteed as they depend on market competition, website condition, search engine updates, and product demand.",
      },
    ],
  },
  ctaSection: {
    heading: "Ready to Grow Your Online Store Organically?",
    subtitle:
      "Choose Basic, Premium, or Custom E-commerce SEO and start turning searchers into shoppers.",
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
