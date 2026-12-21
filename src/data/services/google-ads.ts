import type { ServicePageContent } from "@/types";

export const googleAdsService: ServicePageContent = {
  slug: "google-ads",
  canonicalPath: "/services/google-ads",
  metadata: {
    title: "Best Google Ads Services Agency in India | Ranking By SEO",
    description:
      "Maximize ROAS and capture high-intent buyers with certified Google Ads services in India across Search, Display, Shopping, YouTube Video, App Campaigns, and Performance Max.",
    openGraph: {
      title: "Best Google Ads Services Agency in India | Ranking By SEO",
      description:
        "ROI-driven Google Ads management featuring granular keyword targeting, negative keyword filtering, conversion tracking, and continuous A/B ad testing.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Best Google Ads Services Agency in India",
      description:
        "Certified Google Ads management to lower CPA and scale qualified conversions.",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Digital Marketing Services", href: "/services" },
    { label: "PPC Management", href: "/services/ppc-management" },
    { label: "Google Ads Services" },
  ],
  hero: {
    h1: "Best Google Ads Services Agency in India",
    intro:
      "Ranking By SEO delivers results-focused Google Ads services in India designed to capture high-intent buyers at the exact moment they search. Our certified specialists manage Search, Display, Shopping, Video, App, and Performance Max campaigns to maximize conversions and return on ad spend (ROAS).",
    primaryCta: { label: "See Case Studies", href: "/case-studies" },
    secondaryCta: { label: "See Packages", href: "/packages/ppc" },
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
  threeFeatures: {
    heading: "Drive Qualified Leads with Certified Google Ads Management",
    items: [
      {
        id: "ga-roi-strategy",
        title: "ROI-Driven Strategy",
        description:
          "Every campaign is engineered around qualified leads, sales, and measurable return on ad spend—never vanity clicks—with tight budget pacing and bid control.",
        iconName: "TrendingUp",
      },
      {
        id: "ga-high-intent",
        title: "High-Intent Targeting",
        description:
          "We combine commercial keyword research, location settings, audience signals, and proactive negative keyword lists so your budget reaches genuine buyers.",
        iconName: "Target",
      },
      {
        id: "ga-certified-experts",
        title: "Certified Google Ads Experts",
        description:
          "Our certified Google Ads specialists stay ahead of bidding automation, Responsive Search Ads, and Performance Max best practices to keep campaigns efficient.",
        iconName: "Award",
      },
    ],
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
  featuresGrid: {
    heading: "Google Ads Campaigns We Manage for Maximum ROI",
    intro:
      "We tailor your Google Ads mix to match how buyers discover, evaluate, and purchase your products or services across Google's full advertising ecosystem:",
    items: [
      {
        id: "ga-search-ads",
        title: "Google Search Ads",
        iconName: "Search",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "Reach high-intent prospects actively searching for your products or services at the top of Google SERPs. We manage keyword research, Responsive Search Ads, ad extensions, Quality Score optimization, and bid pacing.",
      },
      {
        id: "ga-display-ads",
        title: "Google Display Ads",
        iconName: "Layers",
        imageSrc: "/images/rbs/off_page_seo.png",
        description:
          "Expand brand reach across millions of partner websites and mobile apps with visually engaging display creatives, custom affinity audiences, and dynamic remarketing to bring past visitors back.",
      },
      {
        id: "ga-shopping-ads",
        title: "Google Shopping Ads",
        iconName: "ShoppingBag",
        imageSrc: "/images/rbs/ecommerce_seo.png",
        description:
          "Built for eCommerce stores to showcase product images, pricing, and brand details right inside Google search results—backed by Merchant Center feed optimization and margin-based bidding.",
      },
      {
        id: "ga-video-ads",
        title: "YouTube & Video Ads",
        iconName: "Megaphone",
        imageSrc: "/images/rbs/organic_seo.png",
        description:
          "Capture attention across YouTube and Google Video Partners through skippable in-stream, bumper, and discovery video ads designed to build recall and drive action.",
      },
      {
        id: "ga-app-campaigns",
        title: "App Promotion Campaigns",
        iconName: "Rocket",
        imageSrc: "/images/rbs/local_seo.png",
        description:
          "Promote mobile applications across Google Search, Google Play, YouTube, and Display—optimizing creatives and bidding for users most likely to install and engage.",
      },
      {
        id: "ga-performance-max",
        title: "Performance Max Campaigns",
        iconName: "Sparkles",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "Unify Search, Shopping, YouTube, Display, Discover, Gmail, and Maps in a single goal-driven campaign—combining strong audience signals and clean conversion tracking with Google AI bidding.",
      },
    ],
  },
  whyChooseUs: {
    heading: "Why Choose Ranking By SEO for Google Ads Services?",
    intro:
      "We combine certified platform expertise with granular conversion tracking and ongoing bid optimization so every ad dollar works harder:",
    imageSrc: "/images/rbs/mainimage-1.webp",
    imageAlt: "Ranking By SEO Google Ads management team",
    items: [
      {
        number: "1",
        title: "CERTIFIED GOOGLE ADS EXPERTS",
        description:
          "Your campaigns are managed by certified specialists who understand search intent, bidding mechanics, and Google Ads policy compliance.",
      },
      {
        number: "2",
        title: "ROI-DRIVEN CAMPAIGN STRATEGY",
        description:
          "We structure campaigns around high-converting keywords, compelling ad copy, and focused landing pages to maximize ROAS and lower CPA.",
      },
      {
        number: "3",
        title: "GRANULAR TARGETING & NEGATIVE KEYWORDS",
        description:
          "Continuous search term mining, negative keyword exclusions, and demographic/location bid adjustments eliminate wasted ad spend.",
      },
      {
        number: "4",
        title: "DEDICATED SUPPORT & TRANSPARENCY",
        description:
          "Clear performance reporting on clicks, CPL, conversion rates, and ROAS—paired with responsive account support whenever you need updates.",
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
      "Check out the satisfaction and success achieved by our happy clients with our Google Ads and PPC management services:",
    items: [
      {
        id: "ga-vineel",
        quote:
          "Ranking By SEO's Google Ads strategies transformed our lead pipeline. Website traffic increased sharply, qualified inquiries climbed, and our campaigns consistently deliver strong ROI.",
        name: "Vineel",
        company: "carolinespringsdental.com.au",
        photoSrc: "/images/rbs/Kyle-Nelson.png",
      },
      {
        id: "ga-mat-campbell",
        quote:
          "Choosing Ranking By SEO for Google Ads management was worth every penny. We are getting more qualified leads than ever before while their team handles all bid and copy optimization.",
        name: "Mat Campbell",
        company: "sers.net.au",
        photoSrc: "/images/rbs/2-2-1.webp",
      },
    ],
  },
  accordions: [
    {
      id: "ga-smart-features",
      heading: "Smart Features of Our Google Ads Services",
      intro:
        "Every campaign is built with tight keyword hygiene, accurate conversion attribution, and continuous creative testing:",
      items: [
        {
          id: "ga-feat-negative-keywords",
          title: "1. Search Term Mining & Negative Keywords",
          paragraphs: [
            "We review search term reports weekly to add irrelevant queries as negative keywords—preventing wasted clicks and funneling budget toward high-converting searches.",
          ],
        },
        {
          id: "ga-feat-rsa-testing",
          title: "2. Responsive Search Ad & Asset Testing",
          paragraphs: [
            "We test headlines, descriptions, sitelinks, callouts, and structured snippets continuously to improve click-through rates and Ad Strength.",
          ],
        },
        {
          id: "ga-feat-conversion-tracking",
          title: "3. GA4, Tag Manager & Call Attribution",
          paragraphs: [
            "We configure accurate form, purchase, and phone-call conversion tracking in Google Ads and GA4 so bidding algorithms optimize for real business outcomes.",
          ],
        },
        {
          id: "ga-feat-quality-score",
          title: "4. Quality Score Optimization",
          paragraphs: [
            "Tightly themed ad groups, high-relevance ad copy, and fast landing pages lift Quality Scores—helping lower cost-per-click and win higher ad positions.",
          ],
        },
        {
          id: "ga-feat-remarketing",
          title: "5. Remarketing & Audience Layering",
          paragraphs: [
            "Re-engage past site visitors and cart abandoners across Search, Display, and YouTube with tailored offers that bring high-intent prospects back to convert.",
          ],
        },
      ],
    },
    {
      id: "ga-process",
      heading: "Our Process After You Choose Our Google Ads Services",
      intro:
        "From initial account audit to daily optimization and transparent reporting, our workflow keeps your ad spend focused on ROI:",
      items: [
        {
          id: "ga-proc-audit",
          title: "1. Account Audit & Goal Discovery",
          paragraphs: [
            "We review historical Google Ads performance (if any), target CPA/ROAS benchmarks, margins, and geographic priorities to define clear campaign KPIs.",
          ],
        },
        {
          id: "ga-proc-keyword-competitor",
          title: "2. Keyword & Competitor Research",
          paragraphs: [
            "We identify high-intent commercial keywords, competitor ad angles, and initial negative keyword lists before spending a rupee of ad budget.",
          ],
        },
        {
          id: "ga-proc-campaign-setup",
          title: "3. Campaign Structure & Ad Copy Creation",
          paragraphs: [
            "We build cleanly segmented campaigns, write persuasive Responsive Search Ads, configure ad extensions, and optimize Merchant Center feeds for Shopping.",
          ],
        },
        {
          id: "ga-proc-tracking",
          title: "4. Conversion Tracking & Launch",
          paragraphs: [
            "After verifying conversion tags, call tracking, and GA4 events, we launch campaigns with controlled daily budgets and bid guardrails.",
          ],
        },
        {
          id: "ga-proc-optimization",
          title: "5. Ongoing Bid, Keyword & Landing Page Optimization",
          paragraphs: [
            "We refine bids by device, location, and schedule, pause underperforming ads, add negative keywords, and recommend landing page improvements to lift conversion rates.",
          ],
        },
        {
          id: "ga-proc-reporting",
          title: "6. Transparent Performance Reporting",
          paragraphs: [
            "Regular reports break down impressions, CTR, CPC, conversions, cost-per-lead, and ROAS alongside clear next-month priorities.",
          ],
        },
      ],
    },
  ],
  caseStudies: {
    heading: "Case Studies",
    seeAllLabel: "See all",
    seeAllHref: "/case-studies",
    items: [
      {
        id: "ga-cs-1",
        metric: "340%",
        metricLabel: "Increase in Conversions",
        industry: "Insurance",
        serviceTag: "Google Ads & PPC",
        logoSrc: "/images/rbs/icici-lombard-logo.png",
        ctaLabel: "See case study",
        href: "/case-studies/swiftshield-insurance-ppc",
      },
      {
        id: "ga-cs-2",
        metric: "460%",
        metricLabel: "Increase in Conversions",
        industry: "EdTech",
        serviceTag: "Google Ads",
        logoSrc: "/images/rbs/physics-wallah.png",
        ctaLabel: "See case study",
        href: "/case-studies/eduspire-academy-ppc",
      },
      {
        id: "ga-cs-3",
        metric: "879%",
        metricLabel: "Website Leads",
        industry: "Property",
        serviceTag: "SEO & PPC",
        logoSrc: "/images/rbs/Foreclosuresdaily-1.png",
        ctaLabel: "See case study",
        href: "/case-studies/real-estate-seo",
      },
    ],
  },
  faq: {
    heading: "Frequently asked questions",
    intro:
      "Have questions about Google Ads campaign types, timelines, budgets, or conversion tracking? Here are answers to common questions:",
    items: [
      {
        question: "What are Google Ads services?",
        answer:
          "Google Ads services cover the strategy, setup, and ongoing management of paid campaigns across Google Search, Display, Shopping, YouTube, App, and Performance Max networks to reach high-intent buyers.",
      },
      {
        question: "How fast do Google Ads generate results?",
        answer:
          "Unlike organic SEO which builds over months, Google Ads provide immediate visibility once campaigns go live—often generating clicks and inquiries within hours, while ongoing optimization improves CPL and ROAS over subsequent weeks.",
      },
      {
        question: "How do you track Google Ads performance?",
        answer:
          "We configure GA4 and Google Ads conversion tracking for form fills, purchases, and phone calls, monitoring CTR, Quality Score, cost-per-lead (CPL), conversion rate, and ROAS.",
      },
      {
        question: "How do you prevent wasted spend on irrelevant searches?",
        answer:
          "We use tightly themed keyword match types, review search term reports regularly, and maintain proactive negative keyword lists to block non-converting queries.",
      },
      {
        question: "Do you manage Google Shopping and Performance Max campaigns?",
        answer:
          "Yes. We optimize Google Merchant Center product feeds, segment products by margin or performance, and manage both Standard Shopping and Performance Max campaigns.",
      },
      {
        question: "Who pays the ad spend—do I retain ownership of my Google Ads account?",
        answer:
          "You retain 100% ownership of your Google Ads account and pay Google directly for ad spend, with complete transparency into every rupee spent.",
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
        id: "ga-blog-1",
        title:
          "Automotive PPC: Proven Google Ads Strategies to Drive Dealership Inquiries",
        date: "June 15, 2026",
        excerpt:
          "Generating consistent dealership inquiries requires tight keyword intent and local ad targeting...",
        imageSrc: "/images/blog/automotive-ppc.svg",
        ctaLabel: "Read More",
        href: "/blog/claude-skills-for-ppc-marketers",
      },
      {
        id: "ga-blog-2",
        title: "PPC for Fashion Brands: How to Target High-Intent Shoppers",
        date: "June 5, 2026",
        excerpt:
          "Use Google Shopping and Performance Max feeds to capture high-intent eCommerce shoppers...",
        imageSrc: "/images/blog/ppc-fashion-brands.svg",
        ctaLabel: "Read More",
        href: "/blog/schema-for-ecommerce",
      },
      {
        id: "ga-blog-3",
        title:
          "PPC for Professional Services: Complete Growth Guide for Lead Generation",
        date: "April 24, 2026",
        excerpt:
          "Capture high-value B2B and local service inquiries with structured Search Ads campaigns...",
        imageSrc: "/images/blog/ppc-professional-services.svg",
        ctaLabel: "Read More",
        href: "/blog/query-fan-out-explained",
      },
    ],
  },
};
