import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";
import { digitalMarketingImportantConditions } from "./digitalMarketingPlans";

export type DigitalMarketingSlug = "basic" | "premium" | "custom";

export interface DmDetailDeliverable {
  title: string;
  description: string;
}

export interface DmDetailSection {
  id: string;
  title: string;
  subtitle?: string;
  platforms?: string[];
  items: DmDetailDeliverable[];
}

export interface DigitalMarketingDetailData {
  slug: DigitalMarketingSlug;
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
  seoSection: DmDetailSection;
  smmSection: DmDetailSection;
  contentSection: DmDetailSection;
  advertisingSection?: DmDetailSection;
  monthlyDeliverables: {
    category: string;
    items: string[];
  }[];
  reportingSection: DmDetailSection;
  supportSection: DmDetailSection;
  additionalServices?: DmDetailSection;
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

export const digitalMarketingDetails: Record<
  DigitalMarketingSlug,
  DigitalMarketingDetailData
> = {
  basic: {
    slug: "basic",
    canonicalPath: "/packages/digital-marketing/basic",
    metadata: {
      title: "Basic – Digital Starter Package (₹4,999/mo) | Digital Marketing",
      description:
        "Everything you need to start building your online presence: foundational SEO for 5 keywords, Facebook & Instagram management, content marketing, and monthly reporting.",
      alternates: { canonical: "/packages/digital-marketing/basic" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Digital Marketing Packages", href: "/packages/digital-marketing" },
      { label: "Basic – Digital Starter" },
    ],
    overview: {
      packageLabel: "Basic Package",
      title: "Basic – Digital Starter",
      price: "₹4,999",
      billingCycle: "/ Month",
      targetAudience:
        "Small businesses, startups, local businesses, and individuals who want to establish their online presence.",
      description:
        "Everything you need to start building your online presence with consistent search optimization, organic social media activity, and foundational content marketing.",
      highlights: [
        "Keyword Research (5 Keywords) & On-Page SEO",
        "Google Business Profile & Local SEO",
        "Facebook & Instagram — 8 Posts, 2 Reels & 4 Stories/mo",
        "1 SEO Blog Article/mo & Monthly Performance Report",
      ],
    },
    seoSection: {
      id: "seo-services",
      title: "Complete SEO Services",
      subtitle:
        "Foundational search engine optimization to help local and new businesses get indexed, visible, and discovered.",
      items: [
        {
          title: "Keyword Research – 5 Keywords",
          description:
            "Identify 5 relevant, high-intent search terms matched to your core products, services, and local market.",
        },
        {
          title: "Basic Website SEO Audit",
          description:
            "Review your website's foundational health, indexing status, and on-page gaps to prioritize improvements.",
        },
        {
          title: "On-Page SEO Optimization",
          description:
            "Optimize page copy and keyword placement so search engines understand what each page offers.",
        },
        {
          title: "Meta Title and Meta Description Optimization",
          description:
            "Craft clear, search-friendly page titles and descriptions to improve click-through rates from search results.",
        },
        {
          title: "Heading Structure Optimization",
          description:
            "Organize H1, H2, and H3 headings across pages for clean content hierarchy and crawlability.",
        },
        {
          title: "Image Alt Text Optimization",
          description:
            "Add descriptive alt attributes to images for accessibility and image search visibility.",
        },
        {
          title: "Basic Internal Linking",
          description:
            "Connect key pages logically so visitors and search crawlers move smoothly through your site.",
        },
        {
          title: "Google Search Console Monitoring",
          description:
            "Monitor indexing status, search impressions, clicks, and crawl alerts in Google Search Console.",
        },
        {
          title: "Google Analytics Setup",
          description:
            "Configure visitor tracking so you can measure traffic sources and page engagement.",
        },
        {
          title: "Google Business Profile Optimization",
          description:
            "Optimize business categories, description, services, and details for local search discovery.",
        },
        {
          title: "Basic Local SEO",
          description:
            "Strengthen local search relevance for customers searching in your city or service area.",
        },
        {
          title: "1 SEO Blog Article per Month",
          description:
            "Research, write, and optimize one monthly blog article targeting relevant customer questions.",
        },
        {
          title: "Monthly SEO Performance Report",
          description:
            "Receive a clear monthly summary of keyword movement, traffic metrics, and completed SEO tasks.",
        },
      ],
    },
    smmSection: {
      id: "social-media-marketing",
      title: "Complete Social Media Marketing Services",
      platforms: ["Facebook", "Instagram"],
      subtitle:
        "Consistent organic social presence on Facebook and Instagram to build trust and engage your local audience.",
      items: [
        {
          title: "8 Social Media Posts / Month",
          description:
            "Designed static or carousel posts aligned with your brand look and monthly marketing themes.",
        },
        {
          title: "2 Reels / Short Videos / Month",
          description:
            "Short-form vertical videos edited from client-provided clips, photos, or motion graphics to boost organic reach.",
        },
        {
          title: "4 Stories / Month",
          description:
            "Regular story updates highlighting offers, updates, and quick brand moments.",
        },
        {
          title: "Social Media Profile Optimization",
          description:
            "Polish bios, profile imagery, contact buttons, and links across Facebook and Instagram.",
        },
        {
          title: "Caption Writing",
          description:
            "Engaging, brand-appropriate captions written to encourage saves, shares, and inquiries.",
        },
        {
          title: "Hashtag Research",
          description:
            "Curated niche and local hashtags selected to help your posts reach relevant audiences.",
        },
        {
          title: "Content Scheduling",
          description:
            "Consistent publishing across the month at optimal posting windows.",
        },
        {
          title: "Basic Audience Engagement",
          description:
            "Monitor routine comments and audience interactions to keep your channels active and welcoming.",
        },
        {
          title: "Monthly Social Media Report",
          description:
            "Monthly breakdown of reach, engagement, follower growth, and top-performing posts.",
        },
      ],
    },
    contentSection: {
      id: "content-marketing",
      title: "Content Marketing",
      subtitle:
        "Steady content creation and planning to support both search visibility and social storytelling.",
      items: [
        {
          title: "1 SEO Blog Article per Month",
          description:
            "Informative, keyword-focused article published monthly to attract organic search visitors.",
        },
        {
          title: "Basic Content Planning",
          description:
            "Monthly topic alignment between your blog and social media calendar.",
        },
        {
          title: "Social Media Content Ideas",
          description:
            "Fresh topic angles tailored to your industry, seasonal offers, and customer FAQs.",
        },
        {
          title: "Content Optimization",
          description:
            "Refine headings, readability, and keyword relevance across published content.",
        },
      ],
    },
    monthlyDeliverables: [
      {
        category: "SEO Deliverables",
        items: [
          "5 Target Keywords",
          "Basic SEO Audit & On-Page Optimization",
          "Google Search Console Monitoring & Analytics Setup",
          "Google Business Profile Optimization & Basic Local SEO",
          "1 SEO Blog Article per Month",
        ],
      },
      {
        category: "Social Media & Content Deliverables",
        items: [
          "2 Platforms: Facebook & Instagram",
          "8 Social Media Posts per Month",
          "2 Reels / Short Videos per Month",
          "4 Stories per Month",
          "Captions, Hashtags, Scheduling & Basic Engagement",
        ],
      },
    ],
    reportingSection: {
      id: "reporting-analytics",
      title: "Reporting and Analytics",
      items: [
        {
          title: "Monthly SEO Performance Report",
          description:
            "Track keyword progress, organic traffic overview, and completed optimization activities each month.",
        },
        {
          title: "Monthly Social Media Report",
          description:
            "Review post reach, impressions, engagement rates, and follower growth on Facebook and Instagram.",
        },
        {
          title: "Google Analytics & Search Console Insights",
          description:
            "Clear visibility into how visitors find and interact with your website.",
        },
      ],
    },
    supportSection: {
      id: "support-consultation",
      title: "Support and Consultation",
      items: [
        {
          title: "Monthly Performance Review",
          description:
            "End-of-month review of results and key takeaways from your campaigns.",
        },
        {
          title: "Basic Marketing Consultation",
          description:
            "Practical guidance on offers, seasonal promotions, and content priorities.",
        },
        {
          title: "Email Support",
          description:
            "Responsive email support for campaign updates, approvals, and questions.",
        },
      ],
    },
    importantNotes: digitalMarketingImportantConditions,
    faq: [
      {
        question: "Who is the Basic – Digital Starter package best for?",
        answer:
          "It is designed for small businesses, startups, local service providers, and individuals who want a consistent, affordable monthly foundation across SEO, Facebook, Instagram, and blog content.",
      },
      {
        question: "Are Facebook or Instagram paid ads included in Basic?",
        answer:
          "No. Basic focuses on organic social media growth, SEO, and content marketing. Paid advertising (Google Ads) is available in the Custom – Digital Dominance package.",
      },
      {
        question: "Can I upgrade from Basic to Premium later?",
        answer:
          "Yes, you can upgrade to Premium – Growth Booster or a Custom plan at any monthly cycle.",
      },
    ],
    cta: {
      heading: "Start Building Your Online Presence Today",
      subtitle:
        "Choose Basic – Digital Starter (₹4,999/month) or request a quote to kick off your monthly digital marketing.",
      primaryLabel: "Get Started",
      primaryHref: "/#request-quote",
      secondaryLabel: "Request a Quote",
      secondaryHref: "/#request-quote",
    },
  },

  premium: {
    slug: "premium",
    canonicalPath: "/packages/digital-marketing/premium",
    metadata: {
      title: "Premium – Growth Booster Package (₹9,999/mo) | Digital Marketing",
      description:
        "Advanced digital marketing solutions to grow your audience and generate more leads: 15-keyword SEO, 4 blogs, 4 backlinks, 3 social platforms, and strategy reviews.",
      alternates: { canonical: "/packages/digital-marketing/premium" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Digital Marketing Packages", href: "/packages/digital-marketing" },
      { label: "Premium – Growth Booster" },
    ],
    overview: {
      badge: "Most Popular",
      packageLabel: "Premium Package",
      title: "Premium – Growth Booster",
      price: "₹9,999",
      billingCycle: "/ Month",
      targetAudience:
        "Growing businesses that want to increase website traffic, improve social media engagement, generate leads, and strengthen their online brand.",
      description:
        "Advanced digital marketing solutions combining 15-keyword technical & off-page SEO, multi-platform organic social media across Instagram, Facebook, and LinkedIn, and strategic content marketing.",
      highlights: [
        "Advanced SEO: 15 Keywords, Technical Audit, 4 Blogs & 4 Backlinks/mo",
        "SMM (Instagram, Facebook, LinkedIn): 12 Posts, 4 Reels & 8 Stories/mo",
        "Content Strategy, Competitor Analysis & Brand Content Planning",
        "Monthly Strategy Review, Performance Analysis & Priority Email Support",
      ],
    },
    seoSection: {
      id: "advanced-seo",
      title: "Complete SEO Services",
      subtitle:
        "Full-spectrum monthly SEO covering technical health, competitor intelligence, content velocity, and quality backlink acquisition.",
      items: [
        {
          title: "Keyword Research – 15 Keywords",
          description:
            "Target 15 commercial and informational keywords mapped across your priority service pages and blog content.",
        },
        {
          title: "Complete Website SEO Audit",
          description:
            "In-depth audit of site structure, indexation, metadata, and content gaps to establish a clear optimization roadmap.",
        },
        {
          title: "Advanced On-Page SEO",
          description:
            "Comprehensive optimization of page copy, semantic relevance, URLs, and user intent alignment.",
        },
        {
          title: "Technical SEO Audit",
          description:
            "Identify and address crawl errors, broken links, redirect chains, canonical tags, and indexing bottlenecks.",
        },
        {
          title: "Meta Tags & Heading Structure Optimization",
          description:
            "Refine meta titles, descriptions, and H1–H3 hierarchies across key pages for stronger search snippets.",
        },
        {
          title: "Internal Linking Optimization",
          description:
            "Build strategic internal link pathways between blog articles and high-converting service pages.",
        },
        {
          title: "Image SEO",
          description:
            "Optimize alt attributes, filenames, and image weight for better accessibility and page performance.",
        },
        {
          title: "Competitor Analysis",
          description:
            "Analyze top-ranking competitors' keywords, content gaps, and backlink profiles to guide monthly priorities.",
        },
        {
          title: "Local SEO Optimization",
          description:
            "Strengthen local visibility, Google Business Profile signals, and location-specific search relevance.",
        },
        {
          title: "Google Search Console & Analytics Monitoring",
          description:
            "Continuous monitoring of search impressions, click-through trends, traffic channels, and user engagement.",
        },
        {
          title: "4 SEO Blog Articles per Month",
          description:
            "Weekly search-optimized articles researched and written to capture broader organic demand.",
        },
        {
          title: "4 Quality Backlink Placements per Month",
          description:
            "White-hat outreach and placement of four relevant, quality backlinks monthly to build domain authority.",
        },
        {
          title: "Monthly Keyword Performance Tracking & Report",
          description:
            "Detailed monthly tracking of all 15 target keywords, organic traffic trends, and backlinks built.",
        },
      ],
    },
    smmSection: {
      id: "social-media-marketing",
      title: "Complete Social Media Marketing Services",
      platforms: ["Instagram", "Facebook", "LinkedIn"],
      subtitle:
        "Coordinated organic growth across B2C and B2B platforms with a structured content calendar and active community engagement.",
      items: [
        {
          title: "12 Social Media Posts / Month",
          description:
            "Custom-designed posts tailored for Instagram, Facebook, and LinkedIn to build consistent brand authority.",
        },
        {
          title: "4 Reels / Short Videos / Month",
          description:
            "Engaging short-form vertical videos edited from client-provided clips, product assets, or motion graphics.",
        },
        {
          title: "8 Stories / Month",
          description:
            "Frequent story sequences for promotions, behind-the-scenes updates, polls, and product highlights.",
        },
        {
          title: "Custom Content Calendar",
          description:
            "Structured monthly publishing calendar planned in advance for smooth review and brand alignment.",
        },
        {
          title: "Professional Caption Writing & Hashtag Research",
          description:
            "Persuasive, platform-tailored copy paired with researched hashtags for organic discoverability.",
        },
        {
          title: "Social Media Profile Optimization",
          description:
            "Optimize bios, banners, highlights, and call-to-action links across all three platforms.",
        },
        {
          title: "Content Scheduling",
          description:
            "Reliable, consistent posting schedule timed for peak audience activity.",
        },
        {
          title: "Community Management & Audience Engagement",
          description:
            "Active comment monitoring, replies, and organic audience interaction to foster trust and loyalty.",
        },
        {
          title: "Monthly Social Media Analytics Report",
          description:
            "Cross-platform metrics covering reach, engagement, follower growth, and top-performing content formats.",
        },
      ],
    },
    contentSection: {
      id: "content-marketing",
      title: "Content Marketing",
      subtitle:
        "Research-driven content strategy that fuels both search rankings and social authority.",
      items: [
        {
          title: "4 SEO Blog Articles per Month",
          description:
            "Consistent long-form content addressing buyer questions and high-intent industry topics.",
        },
        {
          title: "Social Media Content Strategy",
          description:
            "Defined content pillars (educational, proof, promotional, behind-the-scenes) for balanced feed growth.",
        },
        {
          title: "Content Research",
          description:
            "Topic and trend research to keep your brand relevant and authoritative.",
        },
        {
          title: "Competitor Content Analysis",
          description:
            "Identify what resonates in your market and where your brand can stand out.",
        },
        {
          title: "Brand Content Planning",
          description:
            "Align messaging across blog posts, social captions, and seasonal campaigns.",
        },
      ],
    },
    monthlyDeliverables: [
      {
        category: "SEO & Content Deliverables",
        items: [
          "15 Target Keywords & Competitor Analysis",
          "Technical SEO Audit, On-Page SEO & Internal Linking",
          "4 SEO Blog Articles per Month",
          "4 Quality Backlink Placements per Month",
          "Local SEO & Google Search Console / Analytics Monitoring",
        ],
      },
      {
        category: "Social Media Deliverables",
        items: [
          "3 Platforms: Instagram, Facebook & LinkedIn",
          "12 Social Media Posts per Month",
          "4 Reels / Short Videos per Month",
          "8 Stories per Month",
          "Custom Content Calendar & Community Management",
        ],
      },
    ],
    reportingSection: {
      id: "reporting-analytics",
      title: "Reporting and Analytics",
      items: [
        {
          title: "Monthly SEO Report & Keyword Tracking",
          description:
            "Track all 15 target keywords, organic traffic growth, technical fixes, and backlink placements.",
        },
        {
          title: "Monthly Social Media Analytics Report",
          description:
            "Detailed performance metrics across Instagram, Facebook, and LinkedIn.",
        },
        {
          title: "Performance Analysis",
          description:
            "Actionable interpretation of what is driving traffic and engagement each month.",
        },
      ],
    },
    supportSection: {
      id: "support-consultation",
      title: "Support and Consultation",
      items: [
        {
          title: "Monthly Marketing Strategy Review",
          description:
            "Dedicated monthly review of results and upcoming campaign priorities.",
        },
        {
          title: "Priority Email Support",
          description:
            "Faster email response times for campaign requests, content feedback, and strategy questions.",
        },
        {
          title: "Marketing Recommendations",
          description:
            "Proactive recommendations to improve lead capture, messaging, and channel mix.",
        },
      ],
    },
    importantNotes: digitalMarketingImportantConditions,
    faq: [
      {
        question: "Why is Premium – Growth Booster the most popular package?",
        answer:
          "It hits the growth sweet spot for expanding businesses: 15 SEO keywords, 4 monthly blogs, 4 quality backlinks, Technical SEO, and 3-platform organic social media (Instagram, Facebook, LinkedIn) with 12 posts, 4 reels, and 8 stories every month.",
      },
      {
        question: "Are quality backlinks built safely?",
        answer:
          "Yes. Our 4 monthly backlink placements focus strictly on relevant, quality websites using white-hat outreach practices.",
      },
      {
        question: "Can I add Google Ads later if needed?",
        answer:
          "Yes, you can upgrade to our Custom – Digital Dominance package or request a custom add-on for Google Ads management.",
      },
    ],
    cta: {
      heading: "Accelerate Your Growth with Premium",
      subtitle:
        "Get started with Premium – Growth Booster (₹9,999/month) or request a tailored proposal.",
      primaryLabel: "Get Started",
      primaryHref: "/#request-quote",
      secondaryLabel: "Request a Quote",
      secondaryHref: "/#request-quote",
    },
  },

  custom: {
    slug: "custom",
    canonicalPath: "/packages/digital-marketing/custom",
    metadata: {
      title: "Custom – Digital Dominance (Starting at ₹19,999/mo) | Digital Marketing",
      description:
        "Complete digital marketing solutions tailored to your business goals: advanced SEO, multi-platform social media, Google Ads, email marketing, and dedicated account management.",
      alternates: { canonical: "/packages/digital-marketing/custom" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Digital Marketing Packages", href: "/packages/digital-marketing" },
      { label: "Custom – Digital Dominance" },
    ],
    overview: {
      packageLabel: "Custom Package",
      title: "Custom – Digital Dominance",
      pricePrefix: "Starting at",
      price: "₹19,999",
      billingCycle: "/ Month",
      priceNote: "Final quotation depends on business requirements.",
      targetAudience:
        "Established businesses, growing brands, and enterprises looking for comprehensive digital marketing solutions.",
      description:
        "Complete, full-funnel digital marketing tailored to your business goals—combining custom SEO, omnichannel organic social media, Google Ads management, email marketing, and dedicated account management.",
      highlights: [
        "Advanced SEO: Custom Keyword Strategy, Link Building & CRO",
        "Complete SMM (All Relevant Platforms): 20+ Posts, 8+ Reels & 12+ Stories/mo",
        "Google Ads Management: Search, Display, YouTube & Remarketing",
        "Email Marketing, Influencer Coordination & Dedicated Account Manager",
      ],
    },
    seoSection: {
      id: "advanced-seo",
      title: "Complete SEO Services",
      subtitle:
        "Enterprise-level organic search strategy engineered for competitive markets and multi-region growth.",
      items: [
        {
          title: "Comprehensive SEO Audit",
          description:
            "Deep technical, content, and authority audit across your entire web property.",
        },
        {
          title: "Custom Keyword Strategy",
          description:
            "Full-funnel keyword architecture mapped to commercial, comparison, and informational search intent.",
        },
        {
          title: "Advanced Technical SEO",
          description:
            "Crawl budget optimization, structured data/schema, indexation control, and technical performance tuning.",
        },
        {
          title: "Advanced On-Page SEO & Content Optimization",
          description:
            "Optimize landing pages, pillar pages, and editorial content for maximum relevance and engagement.",
        },
        {
          title: "Competitor Research",
          description:
            "Continuous competitive intelligence across search visibility, content velocity, and backlink acquisition.",
        },
        {
          title: "Local / National / International SEO",
          description:
            "Scalable SEO execution tailored to single-city, nationwide, or multi-country target markets.",
        },
        {
          title: "Advanced Internal Linking",
          description:
            "Topic-cluster internal linking architecture to distribute authority to key revenue pages.",
        },
        {
          title: "Strategic Link Building",
          description:
            "High-authority outreach and quality backlink acquisition focused on relevant industry publications.",
        },
        {
          title: "SEO Blog and Article Creation",
          description:
            "Custom monthly volume of authoritative articles and guides tailored to your market.",
        },
        {
          title: "Google Search Console & Analytics Monitoring",
          description:
            "Proactive monitoring of search coverage, organic conversion paths, and attribution metrics.",
        },
        {
          title: "Conversion Rate Optimization",
          description:
            "Data-backed landing page and messaging improvements to turn organic traffic into qualified leads.",
        },
        {
          title: "Advanced Keyword Tracking & Monthly Reports",
          description:
            "Granular keyword tracking and executive-level monthly SEO performance reports.",
        },
      ],
    },
    smmSection: {
      id: "social-media-marketing",
      title: "Complete Social Media Marketing Services",
      platforms: ["Instagram", "Facebook", "LinkedIn", "YouTube", "Other Relevant Platforms"],
      subtitle:
        "High-frequency, multi-channel organic social media management built for brand dominance and audience loyalty.",
      items: [
        {
          title: "20+ Social Media Posts / Month",
          description:
            "High-volume, custom-crafted static and carousel posts across your priority platforms.",
        },
        {
          title: "8+ Reels / Short Videos / Month",
          description:
            "Consistent short-form video output to capture organic discovery on Instagram, Facebook, and YouTube Shorts.",
        },
        {
          title: "12+ Stories / Month",
          description:
            "Active story publishing for launches, testimonials, engagement polls, and daily brand touchpoints.",
        },
        {
          title: "Custom Social Media Strategy & Content Calendar",
          description:
            "Bespoke channel strategies and monthly editorial calendars aligned with product and sales cycles.",
        },
        {
          title: "Professional Captions & Hashtag Strategy",
          description:
            "Conversion-aware storytelling and structured hashtag sets per platform.",
        },
        {
          title: "Community Management & Audience Engagement",
          description:
            "Active daily moderation, replies, and relationship building with your followers.",
        },
        {
          title: "Brand Awareness Campaigns & Performance Analysis",
          description:
            "Coordinated organic awareness pushes backed by granular channel analytics.",
        },
      ],
    },
    contentSection: {
      id: "content-marketing",
      title: "Content Marketing",
      subtitle:
        "Full-funnel editorial, promotional, and brand storytelling content.",
      items: [
        {
          title: "Advanced Content Marketing Strategy",
          description:
            "Comprehensive editorial roadmap aligned with buyer-journey stages and revenue targets.",
        },
        {
          title: "Blog and Article Creation",
          description:
            "Authoritative, research-backed articles that build topical leadership.",
        },
        {
          title: "Social Media Content Strategy & Promotional Content",
          description:
            "Campaign-ready messaging for launches, offers, and brand milestones.",
        },
        {
          title: "Competitor Content Research & Brand Storytelling",
          description:
            "Differentiate your brand voice and narrative against market competitors.",
        },
        {
          title: "Content Performance Analysis",
          description:
            "Measure which topics and formats drive the strongest traffic, engagement, and conversions.",
        },
      ],
    },
    advertisingSection: {
      id: "google-ads-management",
      title: "Paid Advertising – Google Ads Management",
      subtitle:
        "Full-funnel Google Ads execution to capture high-intent searchers and remarket across the web. (Advertising spend is billed separately.)",
      items: [
        {
          title: "Google Search Ads",
          description:
            "Capture prospects actively searching for your products or services on Google Search.",
        },
        {
          title: "Display Ads & YouTube Ads",
          description:
            "Expand brand reach with visual display placements and video campaigns on YouTube.",
        },
        {
          title: "Remarketing Campaigns",
          description:
            "Re-engage past website visitors to bring high-intent prospects back to convert.",
        },
        {
          title: "Keyword & Audience Targeting",
          description:
            "Precision keyword match types, negative keyword pruning, and in-market audience layering.",
        },
        {
          title: "Ad Copy Creation & Campaign Optimization",
          description:
            "Compelling ad variations, bid adjustments, and ongoing quality score improvements.",
        },
        {
          title: "Conversion Tracking & Monthly Google Ads Report",
          description:
            "End-to-end conversion tracking with transparent monthly ROI and cost-per-lead reporting.",
        },
      ],
    },
    monthlyDeliverables: [
      {
        category: "SEO & Paid Search Deliverables",
        items: [
          "Custom Keyword Strategy & Advanced Technical SEO",
          "Local / National / International SEO & Strategic Link Building",
          "Google Ads (Search, Display, YouTube & Remarketing)",
          "Conversion Rate Optimization & Conversion Tracking",
        ],
      },
      {
        category: "Social, Content & Omnichannel Deliverables",
        items: [
          "Instagram, Facebook, LinkedIn, YouTube & Relevant Platforms",
          "20+ Posts, 8+ Reels & 12+ Stories per Month",
          "Email Marketing, Influencer Coordination & Automation Strategy",
          "Dedicated Account Manager & Custom Monthly Reports",
        ],
      },
    ],
    reportingSection: {
      id: "reporting-analytics",
      title: "Reporting and Analytics",
      items: [
        {
          title: "Custom Monthly Performance Reports",
          description:
            "Unified executive reporting across SEO, Social Media, Content, Google Ads, and Lead Generation.",
        },
        {
          title: "Advanced Keyword & Conversion Tracking",
          description:
            "Detailed visibility into ranking progress, funnel drop-offs, and campaign ROI.",
        },
      ],
    },
    supportSection: {
      id: "support-consultation",
      title: "Support and Consultation",
      items: [
        {
          title: "Dedicated Account Manager",
          description:
            "A single point of contact coordinating your SEO, social, content, and paid search specialists.",
        },
        {
          title: "Regular Marketing Strategy Meetings",
          description:
            "Scheduled strategy calls to align campaigns with sales targets, launches, and market shifts.",
        },
      ],
    },
    additionalServices: {
      id: "additional-services",
      title: "Additional Omnichannel Services",
      subtitle:
        "Integrated growth levers available in your custom engagement.",
      items: [
        {
          title: "Influencer Marketing Coordination",
          description:
            "Identify, brief, and coordinate creators to amplify brand trust and reach.",
        },
        {
          title: "Email Marketing Campaigns",
          description:
            "Segmented email newsletters and promotional sequences to nurture leads and repeat buyers.",
        },
        {
          title: "Marketing Automation Strategy",
          description:
            "Design automated follow-up journeys that convert prospects efficiently.",
        },
        {
          title: "Lead Generation & Conversion Rate Optimization",
          description:
            "Full-funnel optimization to maximize qualified inquiries from existing traffic.",
        },
      ],
    },
    importantNotes: digitalMarketingImportantConditions,
    faq: [
      {
        question: "Why does Custom – Digital Dominance list 'Starting at ₹19,999 / Month'?",
        answer:
          "Because enterprise and custom engagements vary by target markets (local, national, or international), keyword scope, social media volume, and Google Ads complexity. Final quotation depends on your specific business requirements.",
      },
      {
        question: "Is Google Ads spend included in the ₹19,999 starting price?",
        answer:
          "No. Google Ads campaign management, targeting, ad copy, and conversion tracking are part of the service scope, while your actual ad spend is paid directly to Google.",
      },
      {
        question: "Can we customize which additional services are included?",
        answer:
          "Yes. Influencer marketing coordination, email marketing, marketing automation, and CRO are tailored to your business goals during discovery.",
      },
    ],
    cta: {
      heading: "Build Your Custom Digital Dominance Plan",
      subtitle:
        "Share your business goals and target markets to receive a tailored quotation and monthly roadmap.",
      primaryLabel: "Request a Custom Quote",
      primaryHref: "/#request-quote",
      secondaryLabel: "Get Started",
      secondaryHref: "/#request-quote",
    },
  },
};

export const digitalMarketingSlugs: DigitalMarketingSlug[] = [
  "basic",
  "premium",
  "custom",
];
