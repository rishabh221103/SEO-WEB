import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";
import { ecommerceSeoConditions } from "./ecommerceSeoPlans";

export type EcommerceSeoSlug = "basic" | "premium" | "custom";

export interface EcommerceSeoSectionBlock {
  id: string;
  title: string;
  subtitle?: string;
  items: {
    title: string;
    description: string;
  }[];
}

export interface EcommerceSeoDetailData {
  slug: EcommerceSeoSlug;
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
    highlights: string[];
  };
  includedServices: string[];
  productPageSeo: EcommerceSeoSectionBlock;
  categoryPageSeo: EcommerceSeoSectionBlock;
  keywordResearch: EcommerceSeoSectionBlock;
  technicalSeo: EcommerceSeoSectionBlock;
  schemaStructuredData: EcommerceSeoSectionBlock;
  websiteStructure: EcommerceSeoSectionBlock;
  reportingTracking: EcommerceSeoSectionBlock;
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

export const ecommerceSeoDetails: Record<
  EcommerceSeoSlug,
  EcommerceSeoDetailData
> = {
  basic: {
    slug: "basic",
    canonicalPath: "/packages/ecommerce-seo/basic",
    metadata: {
      title: "BASIC – E-commerce SEO Starter (₹4,999/mo) | E-commerce SEO",
      description:
        "Suitable for small online stores: up to 20 keywords, 10 product pages, 3 category pages, image ALT optimization, Search Console & Analytics setup, and monthly reporting.",
      alternates: { canonical: "/packages/ecommerce-seo/basic" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "E-commerce SEO Packages", href: "/packages/ecommerce-seo" },
      { label: "BASIC – E-commerce SEO Starter" },
    ],
    overview: {
      packageLabel: "Basic Package",
      title: "BASIC – E-commerce SEO Starter",
      price: "₹4,999",
      billingCycle: "/month",
      description:
        "Suitable for small online stores that want to establish their organic search presence with clean product, category, and technical SEO fundamentals.",
      highlights: [
        "Basic E-commerce SEO Audit & Keyword Research (Up to 20)",
        "Up to 10 Product Page & 3 Category Page Optimizations",
        "Homepage SEO, Meta Tags & Product Image ALT Text",
        "XML Sitemap Check, Search Console & Monthly Report",
      ],
    },
    includedServices: [
      "Basic E-commerce SEO audit",
      "Website structure analysis",
      "Keyword research (up to 20 keywords)",
      "Homepage SEO optimization",
      "Up to 10 product page optimizations",
      "Up to 3 category page optimizations",
      "Meta title and description optimization",
      "Product image ALT text optimization",
      "Basic URL structure optimization",
      "Basic internal linking",
      "XML sitemap check",
      "Robots.txt review",
      "Google Search Console setup",
      "Google Analytics setup",
      "Monthly SEO performance report",
    ],
    productPageSeo: {
      id: "product-page-seo",
      title: "Product Page SEO Details",
      items: [
        {
          title: "Up to 10 Product Page Optimizations",
          description:
            "Optimize product page copy, headings, and keyword relevance for up to 10 priority products.",
        },
        {
          title: "Product Meta & Image ALT Text Optimization",
          description:
            "Write search-friendly product meta titles, descriptions, and descriptive image ALT text.",
        },
      ],
    },
    categoryPageSeo: {
      id: "category-page-seo",
      title: "Category Page SEO Details",
      items: [
        {
          title: "Up to 3 Category Page Optimizations",
          description:
            "Optimize up to 3 core collection/category pages with clear headings and targeted meta tags.",
        },
        {
          title: "Homepage SEO Optimization",
          description:
            "Align your store's homepage title, headings, and summary copy with your main product lines.",
        },
      ],
    },
    keywordResearch: {
      id: "keyword-research",
      title: "Keyword Research Details",
      items: [
        {
          title: "Keyword Research (Up to 20 Keywords)",
          description:
            "Identify up to 20 buyer-intent product and category keywords matched to your store.",
        },
      ],
    },
    technicalSeo: {
      id: "technical-seo",
      title: "Technical SEO Services",
      items: [
        {
          title: "Basic E-commerce SEO Audit",
          description:
            "Audit crawlability, broken links, and foundational technical issues across your store.",
        },
        {
          title: "XML Sitemap Check & Robots.txt Review",
          description:
            "Verify that product and category URLs are cleanly included in your sitemap and not blocked.",
        },
      ],
    },
    schemaStructuredData: {
      id: "schema-structured-data",
      title: "Product Schema and Structured Data",
      items: [
        {
          title: "Basic Product Schema Readiness",
          description:
            "Review basic product structured data readiness so search engines can parse product details.",
        },
      ],
    },
    websiteStructure: {
      id: "website-structure",
      title: "Website Structure Optimization",
      items: [
        {
          title: "Website Structure Analysis & Basic URL Optimization",
          description:
            "Review store hierarchy and clean up basic URL structure for better crawlability.",
        },
        {
          title: "Basic Internal Linking",
          description:
            "Connect homepage, categories, and key product pages logically.",
        },
      ],
    },
    reportingTracking: {
      id: "reporting-tracking",
      title: "Reporting and Tracking Details",
      items: [
        {
          title: "Google Search Console & Google Analytics Setup",
          description:
            "Set up search indexing and store traffic tracking.",
        },
        {
          title: "Monthly SEO Performance Report",
          description:
            "Monthly summary of organic traffic, keyword progress, and completed optimizations.",
        },
      ],
    },
    importantConditions: ecommerceSeoConditions,
    faq: [
      {
        question: "How many product and category pages are optimized in Basic?",
        answer:
          "Basic includes optimization for up to 10 product pages and up to 3 category pages, plus homepage SEO.",
      },
      {
        question: "Does Basic include theme or custom coding changes?",
        answer:
          "No. Website development, major theme changes, and custom functionality are not included unless separately agreed.",
      },
      {
        question: "Can I upgrade to PREMIUM – E-commerce SEO Growth later?",
        answer:
          "Yes. You can upgrade anytime to scale up to 50 keywords, 30 product pages, 10 category pages, Product & Breadcrumb schema, and competitor analysis.",
      },
    ],
    cta: {
      heading: "Launch Your Store's Organic Search Foundation",
      subtitle:
        "Choose BASIC – E-commerce SEO Starter (₹4,999/month) or contact us to get started.",
      primaryLabel: "Get Started",
      primaryHref: "/#request-quote",
      secondaryLabel: "Contact Us",
      secondaryHref: "/#request-quote",
    },
  },

  premium: {
    slug: "premium",
    canonicalPath: "/packages/ecommerce-seo/premium",
    metadata: {
      title: "PREMIUM – E-commerce SEO Growth (₹9,999/mo) | E-commerce SEO",
      description:
        "Suitable for growing online stores: up to 50 keywords, 30 product pages, 10 category pages, Product & Breadcrumb schema, Technical SEO audit, and competitor analysis.",
      alternates: { canonical: "/packages/ecommerce-seo/premium" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "E-commerce SEO Packages", href: "/packages/ecommerce-seo" },
      { label: "PREMIUM – E-commerce SEO Growth" },
    ],
    overview: {
      badge: "Most Popular",
      packageLabel: "Premium Package",
      title: "PREMIUM – E-commerce SEO Growth",
      price: "₹9,999",
      billingCycle: "/month",
      description:
        "Suitable for growing online stores looking to improve product visibility, strengthen technical health, implement structured schema, and scale organic traffic.",
      highlights: [
        "Detailed E-commerce SEO Audit & Keyword Research (Up to 50)",
        "Up to 30 Product Page & 10 Category Page Optimizations",
        "Product Schema & Breadcrumb Schema + Canonical Review",
        "Competitor Analysis, Content Recommendations & Monthly Report",
      ],
    },
    includedServices: [
      "Detailed E-commerce SEO audit",
      "Advanced website structure analysis",
      "Keyword research (up to 50 keywords)",
      "Homepage SEO optimization",
      "Up to 30 product page optimizations",
      "Up to 10 category page optimizations",
      "Product title and description optimization",
      "Meta title and description optimization",
      "Product image SEO",
      "Category page content optimization",
      "Advanced internal linking",
      "URL structure optimization",
      "Technical SEO audit",
      "XML sitemap optimization",
      "Robots.txt optimization",
      "Canonical tag review",
      "Product schema markup",
      "Breadcrumb schema",
      "Google Search Console monitoring",
      "Google Analytics monitoring",
      "Competitor SEO analysis",
      "Monthly SEO content recommendations",
      "Monthly performance report",
    ],
    productPageSeo: {
      id: "product-page-seo",
      title: "Product Page SEO Details",
      items: [
        {
          title: "Up to 30 Product Page Optimizations",
          description:
            "Comprehensive optimization across up to 30 priority products to capture commercial search demand.",
        },
        {
          title: "Product Title, Description & Image SEO",
          description:
            "Refine product titles, benefit-driven descriptions, meta tags, and optimized product image ALT text.",
        },
      ],
    },
    categoryPageSeo: {
      id: "category-page-seo",
      title: "Category Page SEO Details",
      items: [
        {
          title: "Up to 10 Category Page Optimizations",
          description:
            "Optimize up to 10 collection/category pages targeting broader non-branded buyer keywords.",
        },
        {
          title: "Category Page Content & Homepage SEO",
          description:
            "Improve category introductory/supporting copy and align homepage navigation signals.",
        },
      ],
    },
    keywordResearch: {
      id: "keyword-research",
      title: "Keyword Research Details",
      items: [
        {
          title: "Keyword Research (Up to 50 Keywords)",
          description:
            "Map up to 50 high-intent keywords across products, categories, and supporting content.",
        },
        {
          title: "Competitor SEO Analysis & Content Recommendations",
          description:
            "Benchmark competing online stores and deliver monthly SEO content recommendations.",
        },
      ],
    },
    technicalSeo: {
      id: "technical-seo",
      title: "Technical SEO Services",
      items: [
        {
          title: "Detailed & Technical SEO Audit",
          description:
            "Diagnose crawl errors, index bloat, redirect chains, and technical bottlenecks.",
        },
        {
          title: "XML Sitemap, Robots.txt & Canonical Tag Review",
          description:
            "Optimize sitemaps and robots.txt directives and review canonical tags to prevent duplicate-URL dilution.",
        },
      ],
    },
    schemaStructuredData: {
      id: "schema-structured-data",
      title: "Product Schema and Structured Data",
      items: [
        {
          title: "Product Schema Markup",
          description:
            "Implement Product structured data (name, price, availability, SKU) for richer search snippets.",
        },
        {
          title: "Breadcrumb Schema",
          description:
            "Add BreadcrumbList schema so search engines clearly display your store's category hierarchy.",
        },
      ],
    },
    websiteStructure: {
      id: "website-structure",
      title: "Website Structure Optimization",
      items: [
        {
          title: "Advanced Website Structure & URL Optimization",
          description:
            "Refine store navigation hierarchy and clean URL patterns for users and crawlers.",
        },
        {
          title: "Advanced Internal Linking",
          description:
            "Connect related products, categories, and content hubs strategically.",
        },
      ],
    },
    reportingTracking: {
      id: "reporting-tracking",
      title: "Reporting and Tracking Details",
      items: [
        {
          title: "Google Search Console & Analytics Monitoring",
          description:
            "Ongoing monitoring of indexing health, organic impressions, clicks, and landing page traffic.",
        },
        {
          title: "Detailed Monthly Performance Report",
          description:
            "Comprehensive monthly reporting on keyword growth, product/category traffic, and technical progress.",
        },
      ],
    },
    importantConditions: ecommerceSeoConditions,
    faq: [
      {
        question: "Why is PREMIUM – E-commerce SEO Growth the most popular plan?",
        answer:
          "It optimizes up to 30 product pages and 10 category pages with 50 target keywords, Product & Breadcrumb schema markup, technical SEO audits, and competitor analysis.",
      },
      {
        question: "Does Premium include Product and Breadcrumb schema?",
        answer:
          "Yes. Both Product schema markup and Breadcrumb schema are included in PREMIUM – E-commerce SEO Growth.",
      },
      {
        question: "What if technical fixes require custom theme development?",
        answer:
          "Technical recommendations requiring custom development or major theme changes may need separate implementation unless separately agreed.",
      },
    ],
    cta: {
      heading: "Scale Your Store Traffic with Premium E-commerce SEO",
      subtitle:
        "Choose PREMIUM – E-commerce SEO Growth (₹9,999/month) or contact us to get started.",
      primaryLabel: "Get Started",
      primaryHref: "/#request-quote",
      secondaryLabel: "Contact Us",
      secondaryHref: "/#request-quote",
    },
  },

  custom: {
    slug: "custom",
    canonicalPath: "/packages/ecommerce-seo/custom",
    metadata: {
      title: "CUSTOM – E-commerce SEO Advanced (Starting at ₹19,999/mo)",
      description:
        "For large online stores and extensive catalogs: large-scale product & category SEO, faceted navigation review, schema, Core Web Vitals, and blog strategy.",
      alternates: { canonical: "/packages/ecommerce-seo/custom" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "E-commerce SEO Packages", href: "/packages/ecommerce-seo" },
      { label: "CUSTOM – E-commerce SEO Advanced" },
    ],
    overview: {
      packageLabel: "Custom Package",
      title: "CUSTOM – E-commerce SEO Advanced",
      pricePrefix: "Starting at",
      price: "₹19,999",
      billingCycle: "/month",
      description:
        "Built for large online stores, growing brands, and extensive product catalogs requiring faceted navigation governance, duplicate content control, and conversion-focused SEO.",
      highlights: [
        "Large-Scale Product & Multiple Category Page Optimization",
        "Faceted Navigation SEO, Duplicate Content & Canonical Optimization",
        "Product, Breadcrumb & Review/Rating Schema (where eligible)",
        "Core Web Vitals, Content Gap Analysis & E-commerce Blog Strategy",
      ],
    },
    includedServices: [
      "Comprehensive E-commerce SEO strategy",
      "Advanced technical SEO audit",
      "Customized keyword research",
      "Large-scale product page optimization",
      "Multiple category page optimization",
      "Product title and description strategy",
      "Advanced product image SEO",
      "Category content optimization",
      "Advanced internal linking strategy",
      "Website architecture optimization",
      "Faceted navigation SEO review",
      "Duplicate content analysis",
      "Canonical tag optimization",
      "Advanced XML sitemap optimization",
      "Robots.txt optimization",
      "Product schema and structured data",
      "Breadcrumb schema",
      "Review and rating schema where eligible",
      "Page speed and Core Web Vitals recommendations",
      "Competitor SEO analysis",
      "Content gap analysis",
      "E-commerce blog content strategy",
      "Conversion-focused SEO recommendations",
      "Search Console and Analytics monitoring",
      "Advanced organic keyword tracking",
      "Monthly SEO strategy improvements",
      "Detailed performance reports",
    ],
    productPageSeo: {
      id: "product-page-seo",
      title: "Product Page SEO Details",
      items: [
        {
          title: "Large-Scale Product Page Optimization",
          description:
            "Scalable templates, title/description strategy, and optimization workflows across extensive catalogs.",
        },
        {
          title: "Advanced Product Image SEO & Conversion Recommendations",
          description:
            "Optimize product media signals and pair search visibility with conversion-focused UX recommendations.",
        },
      ],
    },
    categoryPageSeo: {
      id: "category-page-seo",
      title: "Category Page SEO Details",
      items: [
        {
          title: "Multiple Category Page & Content Optimization",
          description:
            "Optimize deep category and sub-category trees to capture high-volume commercial head terms.",
        },
        {
          title: "E-commerce Blog Content Strategy",
          description:
            "Develop buying guides and editorial content that funnel informational searchers into product categories.",
        },
      ],
    },
    keywordResearch: {
      id: "keyword-research",
      title: "Keyword Research Details",
      items: [
        {
          title: "Customized Keyword Research & Content Gap Analysis",
          description:
            "Comprehensive keyword mapping paired with competitor content gap analysis.",
        },
        {
          title: "Competitor SEO Analysis",
          description:
            "Ongoing benchmarking against top organic e-commerce competitors in your niche.",
        },
      ],
    },
    technicalSeo: {
      id: "technical-seo",
      title: "Technical SEO Services",
      items: [
        {
          title: "Advanced Technical SEO Audit & Faceted Navigation Review",
          description:
            "Control filter/sort URL crawl bloat and protect crawl budget on large catalogs.",
        },
        {
          title: "Duplicate Content Analysis & Canonical Optimization",
          description:
            "Resolve product variant and parameter duplication with clean canonicalization.",
        },
        {
          title: "Advanced XML Sitemap, Robots.txt & Core Web Vitals",
          description:
            "Optimize crawl directives and deliver page speed & Core Web Vitals recommendations.",
        },
      ],
    },
    schemaStructuredData: {
      id: "schema-structured-data",
      title: "Product Schema and Structured Data",
      items: [
        {
          title: "Product, Breadcrumb & Review/Rating Schema",
          description:
            "Full structured data coverage including review and rating schema where eligible.",
        },
      ],
    },
    websiteStructure: {
      id: "website-structure",
      title: "Website Structure Optimization",
      items: [
        {
          title: "Website Architecture & Advanced Internal Linking Strategy",
          description:
            "Design scalable taxonomy depth and authority-flowing internal links across large catalogs.",
        },
      ],
    },
    reportingTracking: {
      id: "reporting-tracking",
      title: "Reporting and Tracking Details",
      items: [
        {
          title: "Advanced Keyword Tracking & Search Console / Analytics Monitoring",
          description:
            "Monitor organic keyword performance, crawl health, and category/product traffic.",
        },
        {
          title: "Monthly SEO Strategy Improvements & Detailed Reports",
          description:
            "Executive-level monthly reporting paired with iterative strategy refinements.",
        },
      ],
    },
    importantConditions: ecommerceSeoConditions,
    faq: [
      {
        question: "How does CUSTOM – E-commerce SEO Advanced handle large catalogs?",
        answer:
          "It includes scalable product title/description strategies, faceted navigation SEO reviews, duplicate content analysis, canonical tag optimization, and website architecture improvements.",
      },
      {
        question: "Is Review and Rating schema included?",
        answer:
          "Yes, Review and rating schema is implemented where eligible based on your store's verified review data.",
      },
      {
        question: "What determines the final monthly quotation?",
        answer:
          "Pricing starts at ₹19,999/month and depends on catalog size, number of categories, technical complexity, and content requirements.",
      },
    ],
    cta: {
      heading: "Scale Your Large Online Store with E-commerce SEO Advanced",
      subtitle:
        "Starting at ₹19,999/month. Contact our team for a custom catalog SEO proposal.",
      primaryLabel: "Get Started",
      primaryHref: "/#request-quote",
      secondaryLabel: "Contact Us",
      secondaryHref: "/#request-quote",
    },
  },
};

export const ecommerceSeoSlugs: EcommerceSeoSlug[] = [
  "basic",
  "premium",
  "custom",
];
