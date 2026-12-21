import type { BlogPost } from "@/types";

export const blogFeaturedLogos = [
  { name: "Entrepreneur", src: "/images/rbs/entrepreneur.png" },
  { name: "Social Media Today", src: "/images/rbs/social-media-today.png" },
  { name: "SEMRUSH", src: "/images/rbs/semrush.png" },
  { name: "HuffPost", src: "/images/rbs/huffpost.png" },
];

export const blogPostsList: BlogPost[] = [
  {
    slug: "schema-for-ecommerce",
    title:
      "Schema for E-commerce: How to Appear in Rich Snippets and Product Carousel",
    metaDescription:
      "Learn how to implement Product, Offer, AggregateRating, and BreadcrumbList schema markup for e-commerce stores to win Google Rich Snippets and Product Carousels.",
    date: "October 3, 2025",
    readTime: "7 min read",
    category: "eCommerce SEO",
    author: "Ranking By SEO Editorial Team",
    imageSrc: "/images/blog/schema-ecommerce.svg",
    heroIntro:
      "Boost Your Online Store's Visibility with Proven E-commerce SEO Strategies. Increase traffic, improve rankings, and drive more sales with tailored SEO solutions specifically designed for e-commerce businesses.",
    heroBullets: [
      "Step-by-Step DIY Guide for E-commerce Stores",
      "Done-for-You E-commerce SEO Services",
      "Request a Custom Strategy for Your E-commerce Business",
      "Success Stories & Case Studies",
    ],
    excerpt:
      "Appearing in search engine results pages (SERP) and maintaining a consistent position is crucial in...",
    sections: [
      {
        id: "what-is-ecommerce-schema",
        heading: "What Is E-commerce Schema Markup and Why Does It Matter?",
        paragraphs: [
          "Schema markup (structured data) is standardized JSON-LD code added to your product and category pages so search engines and AI shopping engines understand your catalog with zero ambiguity.",
          "Instead of guessing whether a number on your page is a price, a SKU, or a discount percentage, Google reads explicit Product, Offer, and AggregateRating properties—unlocking Rich Snippets with star ratings, live pricing, stock availability, and Product Carousel eligibility.",
        ],
        bullets: [
          "Higher Click-Through Rates (CTR) by displaying stars, price, and In Stock badges right in SERPs",
          "Eligibility for Google Shopping organic Product Carousels and Merchant listings",
          "Better visibility in AI search engines (ChatGPT, Google AI Overviews, Perplexity) that rely on structured entity data",
        ],
      },
      {
        id: "essential-schema-types",
        heading: "Essential Schema Types Every Online Store Needs",
        paragraphs: [
          "You do not need every schema vocabulary on Schema.org—focus on the core e-commerce types that directly trigger rich results and strengthen site hierarchy:",
        ],
        bullets: [
          "Product & Offer: Defines product name, images, SKU/GTIN, currency, price, and availability.",
          "AggregateRating & Review: Surfaces verified customer star ratings and review counts in search snippets.",
          "BreadcrumbList: Clarifies category-to-product hierarchy so Google displays clean breadcrumb paths instead of raw URLs.",
          "FAQPage: Captures extra SERP real estate for common buyer questions on sizing, shipping, and warranties.",
          "Organization: Connects your storefront entity, logo, and customer support channels.",
        ],
      },
      {
        id: "product-carousel-eligibility",
        heading: "How to Qualify for Rich Snippets and the Product Carousel",
        paragraphs: [
          "Winning Product Carousels requires pairing valid Product JSON-LD with clean Google Merchant Center feeds and accurate on-page parity. Every price, currency, and availability value in your JSON-LD must match what a human shopper visibly sees on the product page.",
          "Include high-resolution product images (`image`), unique identifiers (`sku`, `gtin13`, or `mpn`), `brand`, and `shippingDetails` / `hasMerchantReturnPolicy` inside your `Offer` block so Google has complete merchant trust signals.",
        ],
      },
      {
        id: "json-ld-example",
        heading: "Ready-to-Use E-commerce Product JSON-LD Example",
        paragraphs: [
          "Place a dynamically populated JSON-LD script like the template below inside your product page template:",
        ],
        codeSnippet: {
          language: "json",
          code: `{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Organic Cotton Crewneck Tee",
  "image": ["https://example.com/images/cotton-tee.jpg"],
  "description": "Breathable 100% organic cotton crewneck t-shirt.",
  "sku": "OCT-2025-BLK",
  "brand": {
    "@type": "Brand",
    "name": "Urban Threads"
  },
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/products/organic-cotton-tee",
    "priceCurrency": "USD",
    "price": "34.00",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "142"
  }
}`,
        },
      },
      {
        id: "platform-implementation",
        heading: "Implementation Tips for Shopify, WooCommerce & Custom Stores",
        paragraphs: [
          "On Shopify, check your active theme's `product-template` Liquid snippet first—many themes include partial microdata that conflicts with third-party SEO apps. Consolidate into a single clean JSON-LD output.",
          "On WooCommerce, configure your SEO plugin's Product schema module to pull dynamic stock, sale price dates, and verified WooCommerce review counts automatically. For custom Next.js storefronts, render JSON-LD server-side so crawlers see it immediately in the initial HTML.",
        ],
      },
      {
        id: "validate-and-monitor",
        heading: "Validating and Monitoring Your Structured Data",
        paragraphs: [
          "Before deploying schema changes site-wide, test representative product and category URLs in Google's Rich Results Test and the Schema Markup Validator.",
          "After rollout, monitor the Merchant Listings, Product Snippets, and Breadcrumbs reports in Google Search Console weekly to catch missing `priceValidUntil` fields, out-of-stock mismatches, or review policy warnings early.",
        ],
      },
    ],
  },
  {
    slug: "optimize-ecommerce-for-ai-search",
    title:
      "How to Optimize E-commerce Sites for AI Search Engines like SGE, Bing Chat & ChatGPT",
    metaDescription:
      "Actionable playbook to get your e-commerce products cited and recommended in Google AI Overviews, ChatGPT Search, and Copilot.",
    date: "October 1, 2025",
    readTime: "6 min read",
    category: "AI SEO",
    author: "Ranking By SEO Editorial Team",
    imageSrc: "/images/blog/ai-search-ecommerce.svg",
    heroIntro:
      "Capture high-intent shoppers discovering products through conversational AI assistants, Google AI Overviews, and answer engines.",
    heroBullets: [
      "Entity & Product Feed Optimization for LLMs",
      "Comparison & Use-Case Content Architecture",
      "Structured Data & Verified Review Signals",
      "AI Citation Tracking & Reporting",
    ],
    excerpt:
      "The digital shopping landscape has transformed dramatically with the emergence of sophisticated AI search engines...",
    sections: [
      {
        id: "ai-shopping-shift",
        heading: "How AI Search Engines Evaluate E-commerce Brands",
        paragraphs: [
          "Modern AI search assistants synthesize product recommendations by combining structured product feeds, authoritative third-party reviews, and clear specification tables.",
          "Stores that rely solely on generic manufacturer descriptions rarely get cited; brands that publish clear comparisons, use-case guidance, and verified customer proof earn prominent citations.",
        ],
      },
      {
        id: "ai-optimization-checklist",
        heading: "Core Tactics to Win AI Product Recommendations",
        paragraphs: [
          "Align your product pages and buying guides with how conversational queries work:",
        ],
        bullets: [
          "Add structured specification tables (dimensions, materials, compatibility, warranty)",
          "Include clear FAQ blocks answering who each product is best for",
          "Build authoritative digital PR and third-party roundup mentions",
          "Maintain complete Product, Offer, and AggregateRating JSON-LD",
        ],
      },
    ],
  },
  {
    slug: "ultimate-technical-seo-guide-ecommerce",
    title: "The Ultimate Technical SEO Guide for E-Commerce Websites",
    metaDescription:
      "Fix faceted navigation, crawl budget waste, duplicate canonicals, and Core Web Vitals on large e-commerce catalogs.",
    date: "September 23, 2025",
    readTime: "8 min read",
    category: "Technical SEO",
    author: "Ranking By SEO Editorial Team",
    imageSrc: "/images/blog/technical-seo-ecommerce.svg",
    heroIntro:
      "Build a fast, crawl-efficient technical foundation so search engines index your highest-margin category and product pages.",
    heroBullets: [
      "Faceted Navigation & Canonical Control",
      "Core Web Vitals for Product & Category Templates",
      "Out-of-Stock & Seasonal URL Handling",
      "Clean XML Sitemaps & Internal Linking",
    ],
    excerpt:
      "Global e-commerce sales rise to US$6.56 - 6.86 trillion in 2025 and exceed - US$8.0–8.1 trillion by 2027-2028....",
    sections: [
      {
        id: "crawl-budget-facets",
        heading: "Controlling Faceted Navigation and Crawl Waste",
        paragraphs: [
          "Filter combinations (color + size + price + sort) can generate millions of near-duplicate URLs that exhaust crawl budget and dilute ranking signals.",
          "Use `robots.txt` rules, `noindex` / canonical tags, or clean static landing pages only for filter combinations with real search demand.",
        ],
      },
      {
        id: "core-web-vitals",
        heading: "Core Web Vitals & Mobile Speed",
        paragraphs: [
          "Compress hero product imagery, preload primary fonts, defer non-critical third-party scripts, and keep layout shifts (CLS) near zero on variant selectors.",
        ],
      },
    ],
  },
  {
    slug: "query-fan-out-explained",
    title:
      "Query Fan-Out Explained: Why One AI Search Question Can Trigger Multiple Searches",
    metaDescription:
      "Understand how AI search engines decompose complex prompts into sub-queries and how to structure content to win every fan-out branch.",
    date: "December 10, 2026",
    readTime: "5 min read",
    category: "AI SEO",
    author: "Ranking By SEO Editorial Team",
    imageSrc: "/images/rbs/query-fan-out.jpg",
    heroIntro:
      "Learn why single-keyword pages miss AI citations and how topic-cluster coverage captures multi-step AI search fan-out.",
    heroBullets: [
      "How AI Engines Decompose User Prompts",
      "Mapping Sub-Intents Across Topic Clusters",
      "Structuring Clear, Citable Answers",
      "Measuring Multi-Query Visibility",
    ],
    excerpt:
      "Is your content focused on one keyword while AI search engines ask multiple questions? Search...",
    sections: [
      {
        id: "what-is-fan-out",
        heading: "What Is Query Fan-Out in AI Search?",
        paragraphs: [
          "When a user asks an AI search engine a multi-part question, the system issues several background sub-queries to gather pricing, comparisons, pros/cons, and implementation steps before synthesizing one answer.",
          "Covering those connected sub-questions cleanly within your hub-and-spoke content architecture dramatically increases your citation share.",
        ],
      },
    ],
  },
  {
    slug: "claude-skills-for-ppc-marketers",
    title: "10 Claude Skills for PPC Marketers to Improve Campaign Performance",
    metaDescription:
      "Practical ways PPC managers use Claude for keyword clustering, negative keyword mining, ad copy testing, and landing page audits.",
    date: "November 30, 2026",
    readTime: "6 min read",
    category: "PPC",
    author: "Ranking By SEO Editorial Team",
    imageSrc: "/images/rbs/10-Claude-Skills-for-PPC-Marketers-1.png",
    heroIntro:
      "Accelerate search term analysis, ad copy iteration, and landing page conversion audits with repeatable AI workflows.",
    heroBullets: [
      "Search Term & Negative Keyword Clustering",
      "Responsive Search Ad (RSA) Copy Variations",
      "Landing Page Message-Match Audits",
      "Weekly Performance Anomaly Summaries",
    ],
    excerpt:
      "Are you managing pay-per-click (PPC) campaigns manually by yourself and not getting the results you...",
    sections: [
      {
        id: "ppc-workflows",
        heading: "Smarter PPC Workflows Without Losing Strategic Control",
        paragraphs: [
          "Combining human bidding strategy with structured AI analysis helps performance teams spot wasted spend faster and test higher-converting ad angles across Google and Meta Ads.",
        ],
      },
    ],
  },
  {
    slug: "monitor-brand-in-ai-search",
    title:
      "How to Monitor Your Brand in AI Search: A Step-by-Step Guide for ChatGPT, Perplexity & Copilot",
    metaDescription:
      "Step-by-step framework to track brand mentions, sentiment, and competitor citations across ChatGPT, Perplexity, and Copilot.",
    date: "November 19, 2026",
    readTime: "6 min read",
    category: "AI Marketing",
    author: "Ranking By SEO Editorial Team",
    imageSrc: "/images/rbs/AI-search-monitoring.jpg",
    heroIntro:
      "Measure how often AI engines mention, cite, and recommend your brand versus competitors—and close citation gaps.",
    heroBullets: [
      "Building a Core Prompt Benchmark Set",
      "Tracking Brand Citations & Sentiment",
      "Identifying Competitor Source URLs",
      "Turning Citation Gaps into Content Wins",
    ],
    excerpt:
      "Do AI engines like ChatGPT, Perplexity & Copilot mention your brand? If not, then you’re...",
    sections: [
      {
        id: "monitoring-framework",
        heading: "Building Your AI Brand Monitoring Framework",
        paragraphs: [
          "Start by defining 30–50 commercial and comparison prompts your buyers actually ask, then audit which brands and source URLs appear consistently across ChatGPT, Perplexity, Copilot, and Google AI Overviews.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPostsList.find((post) => post.slug === slug);
}
