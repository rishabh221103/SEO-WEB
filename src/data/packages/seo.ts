import type { Metadata } from "next";

export interface SeoPackageTier {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  billingCycle: string;
  badge?: string;
  highlighted?: boolean;
  keywordsLimit: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface SeoPackageDeliverableRow {
  feature: string;
  values: (boolean | string)[];
}

export interface SeoPackageCategory {
  id: string;
  title: string;
  rows: SeoPackageDeliverableRow[];
}

export const affordableSeoPackagesData = {
  canonicalPath: "/packages/seo",
  metadata: {
    title: "Affordable SEO Packages in India (AI-Inclusive) | Ranking By SEO",
    description:
      "Compare transparent, affordable SEO packages in India—Basic, Advanced, Premium, and Supreme—including technical audits, on-page SEO, AI search visibility, link building, and monthly reporting.",
    openGraph: {
      title: "Affordable SEO Packages in India (AI-Inclusive) | Ranking By SEO",
      description:
        "Scalable monthly SEO plans built for startups, growing businesses, and enterprise brands.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Affordable SEO Packages in India",
      description:
        "Transparent monthly SEO plans with AI-inclusive search optimization.",
    },
  } satisfies Metadata,
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Packages" },
    { label: "Affordable SEO Packages" },
  ],
  hero: {
    h1: "Affordable SEO Packages in India",
    intro:
      "Scale organic traffic, climb Google rankings, and capture visibility in AI-powered search with Ranking By SEO's transparent monthly SEO packages. Designed for small businesses, fast-growing brands, and competitive enterprises, each plan combines technical SEO, on-page optimization, content creation, and ethical link building.",
    primaryCta: { label: "Compare Plans", href: "#packages-table" },
    secondaryCta: { label: "See Testimonials", href: "/testimonials" },
    formTitle: "Request A Free Proposal",
  },
  featuredOn: {
    headingPrefix: "Our Work",
    headingHighlight: "Featured On",
    logos: [
      { name: "Entrepreneur", src: "/images/rbs/entrepreneur.png" },
      { name: "SEMRUSH", src: "/images/rbs/semrush.png" },
      { name: "HuffPost", src: "/images/rbs/huffpost.png" },
      { name: "Social Media Today", src: "/images/rbs/social-media-today.png" },
      { name: "Hindustan Times", src: "/images/rbs/Hindustan_Times.png" },
      { name: "Outlook", src: "/images/rbs/Outlook-Logo.png" },
    ],
  },
  plansSection: {
    heading: "Choose the Right SEO Package for Your Business Growth",
    intro:
      "Every monthly SEO plan includes a dedicated account manager, clean white-hat execution, and zero long-term lock-in contracts.",
    tiers: [
      {
        id: "basic",
        name: "Basic",
        subtitle: "Best for small local businesses & startups",
        price: "₹12,499",
        billingCycle: "/ month",
        keywordsLimit: "Up to 25 Keywords",
        ctaLabel: "Get Started",
        ctaHref: "/#request-quote",
      },
      {
        id: "advanced",
        name: "Advanced",
        subtitle: "Ideal for growing regional & SMB brands",
        price: "₹24,999",
        billingCycle: "/ month",
        badge: "Most Popular",
        highlighted: true,
        keywordsLimit: "Up to 50 Keywords",
        ctaLabel: "Get Started",
        ctaHref: "/#request-quote",
      },
      {
        id: "premium",
        name: "Premium",
        subtitle: "Built for competitive national niches",
        price: "₹41,999",
        billingCycle: "/ month",
        keywordsLimit: "Up to 100 Keywords",
        ctaLabel: "Get Started",
        ctaHref: "/#request-quote",
      },
      {
        id: "supreme",
        name: "Supreme",
        subtitle: "Enterprise & multi-location scale",
        price: "₹74,999",
        billingCycle: "/ month",
        keywordsLimit: "150+ Keywords",
        ctaLabel: "Get Custom Quote",
        ctaHref: "/#request-quote",
      },
    ] satisfies SeoPackageTier[],
    categories: [
      {
        id: "website-review",
        title: "Initial Website Review & Analysis",
        rows: [
          {
            feature: "Comprehensive Website SEO Audit",
            values: [true, true, true, true],
          },
          {
            feature: "Keyword Research & Mapping",
            values: ["25 Keywords", "50 Keywords", "100 Keywords", "150+ Keywords"],
          },
          {
            feature: "Competitor Backlink & Content Analysis",
            values: ["2 Competitors", "4 Competitors", "6 Competitors", "10 Competitors"],
          },
          {
            feature: "Content Duplicity & Canonical Check",
            values: [true, true, true, true],
          },
          {
            feature: "Google Penalty & Manual Action Check",
            values: [true, true, true, true],
          },
        ],
      },
      {
        id: "on-page-seo",
        title: "On-Page & Technical Optimization",
        rows: [
          {
            feature: "Title Tags & Meta Descriptions Optimization",
            values: ["Up to 15 Pages", "Up to 30 Pages", "Up to 60 Pages", "100+ Pages"],
          },
          {
            feature: "Header Tags (H1–H3) & URL Structure",
            values: [true, true, true, true],
          },
          {
            feature: "Internal Linking & Anchor Optimization",
            values: [true, true, true, true],
          },
          {
            feature: "Image Alt Text & Compression",
            values: [true, true, true, true],
          },
          {
            feature: "Schema Markup (JSON-LD) Implementation",
            values: [false, true, true, true],
          },
          {
            feature: "XML Sitemap & Robots.txt Optimization",
            values: [true, true, true, true],
          },
          {
            feature: "Core Web Vitals & Page Speed Recommendations",
            values: [false, true, true, true],
          },
          {
            feature: "GA4 & Google Search Console Integration",
            values: [true, true, true, true],
          },
        ],
      },
      {
        id: "ai-seo",
        title: "AI-Inclusive Search Optimization (AEO & GEO)",
        rows: [
          {
            feature: "AI Overviews & Featured Snippet Formatting",
            values: [false, true, true, true],
          },
          {
            feature: "LLM Prompt & Citation Tracking",
            values: ["5 Prompts", "15 Prompts", "30 Prompts", "50+ Prompts"],
          },
          {
            feature: "Entity & FAQ Schema Enrichment",
            values: [false, true, true, true],
          },
        ],
      },
      {
        id: "off-page-content",
        title: "Content Marketing & Off-Page Link Building",
        rows: [
          {
            feature: "SEO Blog Articles / Month",
            values: ["2 Articles", "4 Articles", "6 Articles", "10+ Articles"],
          },
          {
            feature: "High-Authority Guest Post Placements",
            values: ["2 / mo", "4 / mo", "8 / mo", "15 / mo"],
          },
          {
            feature: "Local Citations & Business Directory Listings",
            values: ["10 / mo", "20 / mo", "35 / mo", "50+ / mo"],
          },
          {
            feature: "Google Business Profile Optimization",
            values: [true, true, true, true],
          },
          {
            feature: "Broken Link & Unlinked Mention Reclamation",
            values: [false, false, true, true],
          },
        ],
      },
      {
        id: "reporting",
        title: "Reporting & Dedicated Support",
        rows: [
          {
            feature: "Monthly Keyword Ranking & Traffic Report",
            values: [true, true, true, true],
          },
          {
            feature: "Bi-Weekly Campaign Progress Updates",
            values: [false, true, true, true],
          },
          {
            feature: "Dedicated SEO Account Manager",
            values: [true, true, true, true],
          },
          {
            feature: "Monthly Strategy Review Call",
            values: [false, true, true, true],
          },
        ],
      },
    ] satisfies SeoPackageCategory[],
  },
  clients: {
    heading: "Our Clients",
    logos: [
      { name: "Tata Cliq", src: "/images/rbs/Tata-Cliq-logo.png" },
      { name: "NoBroker", src: "/images/rbs/nobroker.png" },
      { name: "Airtel", src: "/images/rbs/airtel.png" },
      { name: "Religare", src: "/images/rbs/religare.png" },
      { name: "Acko", src: "/images/rbs/acko.png" },
      { name: "99games", src: "/images/rbs/99-games.png" },
      { name: "K12 Print", src: "/images/rbs/k12-print.png" },
      { name: "Atlantica Coffee", src: "/images/rbs/atlantica-coffee.png" },
      { name: "Jaypee Hospital", src: "/images/rbs/jaypee_hospital.png" },
      { name: "Lotus Herbals", src: "/images/rbs/Lotus.png" },
      { name: "WinZO", src: "/images/rbs/winzo.png" },
      { name: "Oppa888", src: "/images/rbs/oppa888.png" },
      { name: "MPL Sports", src: "/images/rbs/mpl-sports.png" },
      { name: "GoalooIN", src: "/images/rbs/goaloo.png" },
      { name: "NSE TalentSprint", src: "/images/rbs/nse.png" },
      { name: "Dwights Outdoors", src: "/images/rbs/dwights-outdoors.png" },
      { name: "Physics Wallah", src: "/images/rbs/physics-wallah.png" },
      { name: "Instahyre", src: "/images/rbs/in.png" },
      { name: "YGS", src: "/images/rbs/ygs.png" },
      { name: "Simplilearn", src: "/images/rbs/simpl-learn.png" },
      { name: "J. Mitra & Co.", src: "/images/rbs/j.-mitra.png" },
      { name: "Innovist", src: "/images/rbs/innovist.png" },
      { name: "ICICI Lombard", src: "/images/rbs/icici-lombard-logo.png" },
      { name: "Bajaj Finserv", src: "/images/rbs/bajaj-finserv.png" },
    ],
  },
  stats: [
    {
      id: "keywords",
      value: 400,
      suffix: "K+",
      label: "Keywords Ranked",
      iconSrc: "/images/rbs/happy-clients.png",
    },
    {
      id: "years",
      prefix: "Since ",
      value: 2010,
      label: "Trusted Expertise",
      iconSrc: "/images/rbs/years-experience.png",
    },
    {
      id: "sales",
      value: 700,
      suffix: "M+",
      label: "Sales Generated",
      iconSrc: "/images/rbs/satisfied-customer.png",
    },
    {
      id: "experts",
      value: 120,
      suffix: "+",
      label: "Certified Experts",
      iconSrc: "/images/rbs/certified-expert.png",
    },
  ],
  whyChooseUs: {
    heading: "Why Choose Ranking By SEO's Affordable SEO Packages?",
    intro:
      "Since 2010, we have helped thousands of startups, SMBs, and global enterprises turn organic search into a predictable revenue channel:",
    imageSrc: "/images/rbs/mainimage-1.webp",
    imageAlt: "Ranking By SEO team",
    items: [
      {
        number: "1",
        title: "INDUSTRY EXPERIENCE",
        description:
          "Over a decade of hands-on SEO execution navigating core algorithm updates across competitive local, national, and eCommerce niches.",
      },
      {
        number: "2",
        title: "CUSTOM SEO SOLUTIONS",
        description:
          "Every package is tailored around your website's current technical health, target market, and priority commercial keywords.",
      },
      {
        number: "3",
        title: "AI-INCLUSIVE SEARCH READY",
        description:
          "Beyond classic blue links, our Advanced, Premium, and Supreme plans optimize for Google AI Overviews and LLM brand citations.",
      },
      {
        number: "4",
        title: "RESULT-DRIVEN REPORTING",
        description:
          "Monthly reports track organic traffic, keyword rankings, backlinks earned, and conversion growth—never empty vanity metrics.",
      },
    ],
  },
  awards: {
    heading: "Our Awards and Partnerships",
    intro:
      "Since our inception in 2010, we have grown into an award-winning digital marketing agency trusted by global brands.",
    badges: [
      { name: "Google Partner", label: "Google Partner" },
      { name: "Clutch Top Agency", label: "Clutch Top Agency" },
      { name: "GoodFirms", label: "GoodFirms Verified" },
      { name: "SEMrush Partner", label: "SEMrush Partner" },
      { name: "SiliconIndia", label: "SiliconIndia Featured" },
      { name: "DesignRush", label: "DesignRush Top Agency" },
      { name: "Tofler", label: "Tofler Verified" },
    ],
  },
  testimonials: {
    heading: "What Our Clients Have to Say",
    intro:
      "See how our affordable monthly SEO packages have helped businesses grow organic rankings, traffic, and leads:",
    items: [
      {
        id: "pkg-sam",
        quote:
          "Partnering with Ranking By SEO transformed our organic presence. Within six months, organic traffic jumped significantly and 14 target keywords reached page one.",
        name: "Sam Mehdi",
        company: "Cos Freight",
        photoSrc: "/images/rbs/2-2-1.webp",
      },
      {
        id: "pkg-kyle",
        quote:
          "Their SEO team improved both our search rankings and on-site user experience—reducing bounce rate by 40% while nearly doubling conversion rates.",
        name: "Kyle Nelson",
        company: "Results Imagery",
        photoSrc: "/images/rbs/Kyle-Nelson.png",
      },
    ],
  },
  faq: {
    heading: "Frequently asked questions",
    intro:
      "Have questions about our monthly SEO packages, pricing, deliverables, or timelines? Here are answers to the most common questions:",
    items: [
      {
        question: "What is included in your affordable SEO packages?",
        answer:
          "All packages include an initial technical and backlink audit, keyword research, on-page optimization (titles, meta descriptions, headings, internal links), XML sitemap and robots.txt setup, Google Business Profile optimization, content creation, ethical link building, and monthly reporting.",
      },
      {
        question: "How much do your SEO packages cost?",
        answer:
          "Our standard monthly SEO packages start at ₹12,499/month for the Basic plan (up to 25 keywords) and scale through Advanced (₹24,999/month), Premium (₹41,999/month), and Supreme (₹74,999/month) based on keyword count, competition, and content/link volume.",
      },
      {
        question: "Are there any long-term contracts or lock-in periods?",
        answer:
          "No. We work on flexible month-to-month engagements so you stay with us because of measurable ranking and traffic growth, not rigid contracts.",
      },
      {
        question: "How long does it take to see results from an SEO package?",
        answer:
          "Technical and on-page fixes begin showing indexing improvements within weeks, while meaningful ranking, organic traffic, and lead gains typically compound over 3 to 6 months depending on competition.",
      },
      {
        question: "Can I upgrade or customize my SEO package later?",
        answer:
          "Yes. You can upgrade, adjust deliverables, or request a custom local, eCommerce, or enterprise SEO scope at any time as your business grows.",
      },
    ],
  },
  blogSection: {
    heading: "Helpful Resources",
    subtitle:
      "Need more advice on how to boost your online presence? Check out some of our blog posts!",
    viewMoreLabel: "View More",
    viewMoreHref: "/blog",
    posts: [
      {
        id: "pkg-blog-1",
        title: "Query Fan-Out Explained: How AI Search Expands Ranking Signals",
        date: "June 15, 2026",
        excerpt:
          "Understand how AI-inclusive SEO structures content and citations for modern search engines...",
        imageSrc: "/images/blog/query-fan-out.jpg",
        ctaLabel: "Read More",
        href: "/blog/query-fan-out-explained",
      },
      {
        id: "pkg-blog-2",
        title: "Schema for Ecommerce: Structured Data That Boosts Organic Visibility",
        date: "June 5, 2026",
        excerpt:
          "Pair clean technical SEO with structured schema markup to win richer search results...",
        imageSrc: "/images/blog/automotive-ppc.svg",
        ctaLabel: "Read More",
        href: "/blog/schema-for-ecommerce",
      },
      {
        id: "pkg-blog-3",
        title: "How to Monitor Your Brand Citations in AI Search",
        date: "April 24, 2026",
        excerpt:
          "Track keyword rankings alongside AI brand mentions to measure full-funnel search ROI...",
        imageSrc: "/images/blog/AI-search-monitoring.jpg",
        ctaLabel: "Read More",
        href: "/blog/monitor-brand-in-ai-search",
      },
    ],
  },
};
