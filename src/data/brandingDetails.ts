import type { Metadata } from "next";
import type { BreadcrumbItem, ServiceFaqItem } from "@/types";

export type BrandingPackageSlug = "basic" | "premium" | "custom";

export interface BrandingDetailItem {
  title: string;
  description: string;
  bullets?: string[];
}

export interface BrandingDetailSection {
  id: string;
  title: string;
  billingBadge: string;
  intro?: string;
  platforms?: string[];
  note?: string;
  items: BrandingDetailItem[];
}

export interface BrandingPackageDetailData {
  slug: BrandingPackageSlug;
  canonicalPath: string;
  metadata: Metadata;
  breadcrumb: BreadcrumbItem[];
  hero: {
    badge?: string;
    title: string;
    packageLabel: string;
    description: string;
    overviewNote?: string;
    highlights: string[];
    primaryCta: { label: string; href: string };
    secondaryCta?: { label: string; href: string };
  };
  websiteSection: BrandingDetailSection;
  domainHostingSection: BrandingDetailSection;
  seoSection: BrandingDetailSection;
  smmSection: BrandingDetailSection;
  advertisingSection?: BrandingDetailSection;
  supportSection: BrandingDetailSection;
  whatsIncludedSummary: {
    title: string;
    billingBadge: string;
    items: string[];
  }[];
  importantConditions: string[];
  exclusions: string[];
  faq: {
    heading: string;
    intro: string;
    items: ServiceFaqItem[];
  };
  finalCta: {
    heading: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    secondaryCta?: { label: string; href: string };
  };
}

const sharedBusinessConditions: string[] = [
  "Advertising budgets are paid separately by clients.",
  "Professional video shooting is not included unless agreed.",
  "SEO rankings and traffic results cannot be guaranteed.",
  "Monthly marketing services operate under a recurring agreement.",
  "Additional development work outside the agreed scope may incur extra charges.",
];

export const brandingPackageDetails: Record<
  BrandingPackageSlug,
  BrandingPackageDetailData
> = {
  basic: {
    slug: "basic",
    canonicalPath: "/branding/basic",
    metadata: {
      title: "Business Starter Package | Basic Branding, Website & SEO",
      description:
        "Ideal for new businesses, startups, and local brands looking to establish a professional online presence with a 5-page website, SEO, and social media.",
      alternates: { canonical: "/branding/basic" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Branding", href: "/branding" },
      { label: "Business Starter" },
    ],
    hero: {
      packageLabel: "Basic Package",
      title: "Business Starter",
      description:
        "Ideal for new businesses, startups, and local brands looking to establish a professional online presence.",
      highlights: [
        "5-Page Responsive Business Website (One-Time)",
        "5-Keyword On-Page SEO & Google Setup (Monthly)",
        "Facebook + Instagram Management — 8 Posts & 2 Reels/mo",
        "1 Month Free Technical Support & Basic Security Setup",
      ],
      primaryCta: {
        label: "Get Started",
        href: "/branding?package=Basic+%E2%80%93+Business+Starter#get-quote",
      },
      secondaryCta: {
        label: "Request a Quote",
        href: "/branding?package=Basic+%E2%80%93+Business+Starter+Quote#get-quote",
      },
    },
    websiteSection: {
      id: "website-development",
      title: "Website Development",
      billingBadge: "One-Time",
      intro:
        "A clean, mobile-ready business website built as a one-time setup deliverable so customers can find and contact you easily.",
      items: [
        {
          title: "1. Professional Business Website",
          description:
            "One professionally designed business website with a maximum of 5 core pages.",
          bullets: [
            "Pages include Home, About, Services, Projects, and Contact",
            "Structured layout tailored to present your brand clearly",
          ],
        },
        {
          title: "2. Responsive Website Design",
          description:
            "Your website adapts smoothly across every screen size for a consistent visitor experience.",
          bullets: [
            "Mobile-friendly layout",
            "Tablet compatibility",
            "Desktop compatibility",
          ],
        },
        {
          title: "3. UI/UX Design",
          description:
            "Focused on clarity and ease of use so visitors can navigate and inquire without friction.",
          bullets: [
            "Clean and professional interface",
            "User-friendly navigation",
            "Consistent design elements",
          ],
        },
        {
          title: "4. Contact Form Integration",
          description:
            "Capture customer inquiries directly from your website.",
          bullets: [
            "Customer inquiry form",
            "Basic form validation",
            "Contact information integration",
          ],
        },
      ],
    },
    domainHostingSection: {
      id: "domain-hosting",
      title: "Domain & Web Hosting",
      billingBadge: "Included",
      intro:
        "Essential domain, hosting, email, SSL, and backup specifications included to get your starter website online reliably.",
      items: [
        {
          title: "1 Domain Registration",
          description:
            "Primary business domain registration configured for your starter website.",
        },
        {
          title: "Shared Web Hosting",
          description:
            "Reliable shared hosting environment suited for a 5-page business website.",
        },
        {
          title: "5 GB SSD Storage",
          description:
            "Fast solid-state storage for website pages, media assets, and business emails.",
        },
        {
          title: "Standard Bandwidth",
          description:
            "Consistent monthly bandwidth allocation for day-to-day local and startup traffic.",
        },
        {
          title: "1–2 Professional Email Accounts",
          description:
            "Domain-branded email accounts to give your customer communication a credible business identity.",
        },
        {
          title: "SSL Certificate",
          description:
            "Encrypted HTTPS connection to protect visitor data and meet browser security standards.",
        },
        {
          title: "Weekly Website Backup",
          description:
            "Scheduled weekly backups of your website files for recovery peace of mind.",
        },
        {
          title: "Basic Hosting Support",
          description:
            "Foundational hosting assistance to keep your domain, DNS, and site uptime running smoothly.",
        },
      ],
    },
    seoSection: {
      id: "seo-services",
      title: "SEO – Search Engine Optimization",
      billingBadge: "Monthly",
      intro:
        "Foundational monthly SEO work focused on making your 5-page website discoverable in search engines and local listings.",
      items: [
        {
          title: "1. Keyword Research – 5 Keywords",
          description:
            "Research relevant keywords according to your business and services to identify suitable search terms.",
        },
        {
          title: "2. On-Page SEO",
          description:
            "Optimize all 5 website pages to improve page structure, clarity, and content relevance.",
        },
        {
          title: "3. Meta Title and Description",
          description:
            "Write SEO-friendly page titles and meta descriptions for each of your 5 pages.",
        },
        {
          title: "4. Image SEO",
          description:
            "Optimize image alt attributes and use descriptive image names where applicable.",
        },
        {
          title: "5. Heading Optimization",
          description:
            "Implement a proper H1, H2, and H3 heading structure across all pages.",
        },
        {
          title: "6. Google Search Console Setup",
          description:
            "Website verification, XML sitemap submission, and basic indexing monitoring.",
        },
        {
          title: "7. Google Analytics Setup",
          description:
            "Configure website traffic tracking and basic visitor analytics.",
        },
        {
          title: "8. Google Business Profile Setup",
          description:
            "Business profile setup or optimization, subject to client eligibility and Google verification.",
        },
        {
          title: "9. SEO Blog Article",
          description:
            "1 SEO-friendly blog article written and published per month.",
        },
        {
          title: "10. Monthly SEO Report",
          description:
            "Clear monthly summary covering keyword performance, organic traffic overview, and completed SEO activities.",
        },
      ],
    },
    smmSection: {
      id: "social-media-marketing",
      title: "Social Media Marketing",
      billingBadge: "Monthly",
      platforms: ["Facebook", "Instagram"],
      intro:
        "Consistent monthly brand presence across Facebook and Instagram to keep your audience engaged.",
      note: "Note: Professional video shooting is not included unless agreed separately.",
      items: [
        {
          title: "1. Social Media Profile Optimization",
          description:
            "Align bios, profile visuals, and contact links on Facebook and Instagram for a cohesive brand impression.",
        },
        {
          title: "2. 8 Social Media Posts per Month",
          description:
            "Designed static/carousel posts tailored to your products, services, and brand voice.",
        },
        {
          title: "3. 2 Reels / Short Videos per Month",
          description:
            "Short-form vertical videos edited from client-provided clips, stock assets, or motion graphics.",
        },
        {
          title: "4. Captions and Hashtag Research",
          description:
            "Engaging post copy paired with relevant hashtags to support organic reach.",
        },
        {
          title: "5. Content Scheduling",
          description:
            "Consistent publishing schedule across Facebook and Instagram.",
        },
        {
          title: "6. Monthly Performance Report",
          description:
            "Monthly overview of post reach, engagement, and follower growth.",
        },
      ],
    },
    supportSection: {
      id: "support-maintenance",
      title: "Support and Maintenance",
      billingBadge: "Included",
      intro:
        "Post-launch technical support and security basics to keep your starter website running smoothly.",
      items: [
        {
          title: "1 Month Free Technical Support",
          description:
            "Assistance with minor updates, bug fixes, and technical questions during your first month live.",
        },
        {
          title: "Basic Website Security Setup",
          description:
            "Standard security configuration and SSL readiness to protect your business site.",
        },
      ],
    },
    whatsIncludedSummary: [
      {
        title: "Website Development",
        billingBadge: "One-Time",
        items: [
          "1 Professional Business Website (Max 5 Pages: Home, About, Services, Projects, Contact)",
          "Responsive Design (Mobile, Tablet, Desktop)",
          "Basic UI/UX Design",
          "Contact Form Integration",
        ],
      },
      {
        title: "Domain & Web Hosting",
        billingBadge: "Included",
        items: [
          "1 Domain Registration & Shared Web Hosting",
          "5 GB SSD Storage & Standard Bandwidth",
          "1–2 Professional Email Accounts",
          "SSL Certificate & Weekly Website Backup",
          "Basic Hosting Support",
        ],
      },
      {
        title: "SEO Services",
        billingBadge: "Monthly",
        items: [
          "Keyword Research – 5 Keywords",
          "On-Page SEO for all 5 pages",
          "Meta Title & Description Optimization",
          "Image Alt Text & Heading Structure Optimization",
          "Google Search Console & Google Analytics Setup",
          "Google Business Profile Setup",
          "1 SEO Blog Article per Month",
          "Monthly SEO Report",
        ],
      },
      {
        title: "Social Media Marketing",
        billingBadge: "Monthly",
        items: [
          "2 Platforms (Facebook + Instagram)",
          "8 Posts per Month & 2 Reels / Short Videos per Month",
          "Captions & Hashtag Research",
          "Profile Optimization & Content Scheduling",
          "Monthly Performance Report",
        ],
      },
      {
        title: "Support & Maintenance",
        billingBadge: "Included",
        items: [
          "1 Month Free Technical Support",
          "Basic Website Security Setup",
        ],
      },
    ],
    importantConditions: sharedBusinessConditions,
    exclusions: [
      "Paid advertising management and ad spend are not included in Business Starter.",
      "Professional on-site video shooting is not included unless agreed separately.",
      "Pages beyond 5 or custom backend/database features require an upgrade or separate quote.",
    ],
    faq: {
      heading: "Business Starter FAQs",
      intro:
        "Common questions about the Basic – Business Starter branding package.",
      items: [
        {
          question: "Which 5 pages are included in the Business Starter website?",
          answer:
            "The 5 core pages are Home, About, Services, Projects, and Contact. If you need a slightly different page structure within 5 pages, we can adjust it during kickoff.",
        },
        {
          question: "Do I need to provide videos for the 2 monthly Reels?",
          answer:
            "You can share raw clips or product photos from your phone, or we can create motion-graphic/stock-based Reels. Professional on-site video shooting is not included unless agreed separately.",
        },
        {
          question: "Is Google Business Profile verification guaranteed?",
          answer:
            "We handle the setup and optimization of your Google Business Profile, subject to your business meeting Google's eligibility rules and completing Google's verification step.",
        },
      ],
    },
    finalCta: {
      heading: "Ready to Launch Your Business Online?",
      subtitle:
        "Get started with the Basic – Business Starter package or request a tailored quote for your business.",
      primaryCta: {
        label: "Get Started",
        href: "/branding?package=Basic+%E2%80%93+Business+Starter#get-quote",
      },
      secondaryCta: {
        label: "Request a Quote",
        href: "/branding?package=Basic+%E2%80%93+Business+Starter+Quote#get-quote",
      },
    },
  },

  premium: {
    slug: "premium",
    canonicalPath: "/branding/premium",
    metadata: {
      title: "Business Growth Package | Premium Branding, SEO & Social Media",
      description:
        "Built for growing businesses that want to improve search rankings, increase brand visibility, attract more customers, and generate qualified leads.",
      alternates: { canonical: "/branding/premium" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Branding", href: "/branding" },
      { label: "Business Growth" },
    ],
    hero: {
      badge: "Most Popular",
      packageLabel: "Premium Package",
      title: "Business Growth",
      description:
        "Built for growing businesses that want to improve search rankings, increase brand visibility, attract more customers, and generate qualified leads.",
      highlights: [
        "12-Page Custom Website with Admin Dashboard & Blog (One-Time)",
        "15 Keywords, Technical SEO, 4 Blogs & 4 Backlinks/mo",
        "Instagram, Facebook & LinkedIn — 12 Posts, 4 Reels & 4 Stories/mo",
        "3 Months Free Technical Support & 4 Website Design Revisions",
      ],
      primaryCta: {
        label: "Get Started",
        href: "/branding?package=Premium+%E2%80%93+Business+Growth#get-quote",
      },
      secondaryCta: {
        label: "Request a Quote",
        href: "/branding?package=Premium+%E2%80%93+Business+Growth+Quote#get-quote",
      },
    },
    websiteSection: {
      id: "website-development",
      title: "Website Development",
      billingBadge: "One-Time",
      intro:
        "A custom-designed, scalable website built for higher conversion rates, content publishing, and fast page loads.",
      items: [
        {
          title: "1. Professional Custom Website – Maximum 12 Pages",
          description:
            "Expands beyond a basic brochure site with dedicated service, landing, and company pages to target multiple customer segments.",
        },
        {
          title: "2. Premium UI/UX Design",
          description:
            "Custom visual hierarchy and conversion-focused layouts that build trust and guide visitors toward inquiries.",
        },
        {
          title: "3. Fully Responsive Website",
          description:
            "Tested across mobile, tablet, and desktop viewports so every lead form and CTA works seamlessly on any device.",
        },
        {
          title: "4. Contact Form and WhatsApp Integration",
          description:
            "Captures structured inquiries via forms while offering instant WhatsApp messaging for high-intent prospects.",
        },
        {
          title: "5. Custom Admin Dashboard",
          description:
            "Allows your internal team to manage site content, updates, or inquiries without needing developer assistance.",
        },
        {
          title: "6. Blog Integration",
          description:
            "Built-in blog architecture to publish monthly SEO articles and build long-term organic authority.",
        },
        {
          title: "7. Basic API Integration",
          description:
            "Connects your website with essential external tools such as CRM webhooks, email marketing, or booking widgets.",
        },
        {
          title: "8. Website Speed Optimization",
          description:
            "Asset optimization and clean front-end delivery to improve Core Web Vitals, user retention, and search readiness.",
        },
      ],
    },
    domainHostingSection: {
      id: "domain-hosting",
      title: "Domain & Web Hosting",
      billingBadge: "Included",
      intro:
        "Upgraded hosting capacity, daily backups, caching, and priority support built for growing websites and higher traffic.",
      items: [
        {
          title: "1 Domain Registration",
          description:
            "Primary domain registration aligned with your brand and website architecture.",
        },
        {
          title: "Premium Shared / Managed Hosting",
          description:
            "Higher-resource hosting environment tuned for custom multi-page business websites.",
        },
        {
          title: "20 GB SSD Storage",
          description:
            "Generous SSD storage for expanded pages, blog media, and email accounts.",
        },
        {
          title: "Higher Bandwidth Allocation",
          description:
            "Expanded bandwidth capacity to handle growing organic and campaign traffic.",
        },
        {
          title: "Up to 5 Professional Email Accounts",
          description:
            "Multiple domain-branded email inboxes for sales, support, and leadership.",
        },
        {
          title: "SSL Certificate",
          description:
            "Full HTTPS encryption across your custom website and admin dashboard.",
        },
        {
          title: "Daily Website Backup",
          description:
            "Automated daily backups so recent content and blog updates are always protected.",
        },
        {
          title: "Enhanced Website Performance",
          description:
            "Optimized server resource allocation for faster page loads and smoother user journeys.",
        },
        {
          title: "Server-side Caching (where supported)",
          description:
            "Caching configuration to reduce server response times and improve repeat visit speed.",
        },
        {
          title: "Priority Hosting Support",
          description:
            "Faster hosting troubleshooting and configuration assistance when your team needs it.",
        },
      ],
    },
    seoSection: {
      id: "advanced-seo",
      title: "Advanced SEO",
      billingBadge: "Monthly",
      intro:
        "Comprehensive monthly search optimization combining technical health, content creation, and authority building. (Note: Specific Google rankings cannot be guaranteed as search algorithms are controlled by search engines.)",
      items: [
        {
          title: "1. Keyword Research – 15 Keywords",
          description:
            "Identify 15 high-intent commercial and informational keywords mapped directly to your service and blog pages.",
        },
        {
          title: "2. Complete On-Page SEO",
          description:
            "Optimize titles, meta descriptions, headings, copy structure, and URLs across your website pages.",
        },
        {
          title: "3. Technical SEO Audit",
          description:
            "Audit crawlability, broken links, redirects, canonical tags, and indexing issues, and implement fixes.",
        },
        {
          title: "4. Internal Linking Optimization",
          description:
            "Connect related service pages and blog articles strategically to help users and search crawlers navigate.",
        },
        {
          title: "5. Image SEO",
          description:
            "Compress images for faster load times and optimize alt text and filenames for relevance.",
        },
        {
          title: "6. 4 SEO Blog Articles per Month",
          description:
            "Research, write, and publish four search-optimized articles monthly to capture broader organic queries.",
        },
        {
          title: "7. 4 Quality Backlink Placements per Month",
          description:
            "Outreach and placement of four relevant, white-hat backlinks per month to strengthen domain authority.",
        },
        {
          title: "8. Competitor Analysis",
          description:
            "Review competing websites' keywords, content gaps, and backlink profiles to guide monthly priorities.",
        },
        {
          title: "9. Google Search Console Monitoring",
          description:
            "Ongoing tracking of impressions, clicks, indexing status, and search coverage warnings.",
        },
        {
          title: "10. Google Analytics Monitoring",
          description:
            "Monitor organic traffic trends, landing page engagement, and key user actions.",
        },
        {
          title: "11. Local SEO Optimization",
          description:
            "Optimize local signals, Google Business Profile activity, and location-relevant keywords.",
        },
        {
          title: "12. Monthly SEO Performance Report",
          description:
            "Detailed monthly report summarizing keyword movement, traffic trends, backlinks built, and next-month plans.",
        },
      ],
    },
    smmSection: {
      id: "social-media-marketing",
      title: "Social Media Marketing",
      billingBadge: "Monthly",
      platforms: ["Instagram", "Facebook", "LinkedIn"],
      intro:
        "Multi-platform content planning and community presence built to grow brand awareness and trust across B2C and B2B audiences.",
      items: [
        {
          title: "1. 12 Social Media Posts per Month",
          description:
            "Custom-designed posts maintaining a steady, professional brand presence across your channels.",
        },
        {
          title: "2. 4 Reels / Short Videos per Month",
          description:
            "Short-form video content designed to boost organic discovery and showcase your offerings.",
        },
        {
          title: "3. 4 Stories per Month",
          description:
            "Timely story graphics to highlight offers, updates, and behind-the-scenes brand moments.",
        },
        {
          title: "4. Monthly Content Calendar",
          description:
            "Planned monthly publishing schedule shared for visibility and smooth campaign alignment.",
        },
        {
          title: "5. Captions and Hashtag Research",
          description:
            "Persuasive copywriting and platform-appropriate hashtags tailored to each post.",
        },
        {
          title: "6. Social Media Profile Optimization",
          description:
            "Keep bios, highlights, banners, and contact CTAs polished across Instagram, Facebook, and LinkedIn.",
        },
        {
          title: "7. Basic Community Management",
          description:
            "Monitor incoming comments and basic messages to keep engagement responsive.",
        },
        {
          title: "8. Monthly Analytics Report",
          description:
            "Track reach, impressions, engagement, and audience growth across all three platforms.",
        },
      ],
    },
    supportSection: {
      id: "support-maintenance",
      title: "Support and Revisions",
      billingBadge: "Included",
      intro:
        "Extended technical support and design flexibility as your business scales.",
      items: [
        {
          title: "3 Months Free Technical Support",
          description:
            "Three months of post-launch technical assistance, troubleshooting, and guidance.",
        },
        {
          title: "4 Website Design Revisions",
          description:
            "Four rounds of design revisions during development to ensure every page matches your expectations.",
        },
      ],
    },
    whatsIncludedSummary: [
      {
        title: "Website Development",
        billingBadge: "One-Time",
        items: [
          "1 Professional Custom Website (Max 12 Pages)",
          "Premium UI/UX Design & Fully Responsive Layout",
          "Contact Form & WhatsApp Integration",
          "Custom Admin Dashboard & Blog Integration",
          "Basic API Integration & Speed Optimization",
        ],
      },
      {
        title: "Domain & Web Hosting",
        billingBadge: "Included",
        items: [
          "1 Domain Registration & Premium Shared / Managed Hosting",
          "20 GB SSD Storage & Higher Bandwidth Allocation",
          "Up to 5 Professional Email Accounts",
          "SSL Certificate & Daily Website Backup",
          "Enhanced Website Performance & Server-side Caching (where supported)",
          "Priority Hosting Support",
        ],
      },
      {
        title: "Advanced SEO",
        billingBadge: "Monthly",
        items: [
          "Keyword Research – 15 Keywords & Competitor Analysis",
          "Complete On-Page SEO, Internal Linking & Image SEO",
          "Technical SEO Audit & Local SEO Optimization",
          "4 SEO Blog Articles & 4 Quality Backlinks per Month",
          "Google Search Console & Analytics Monitoring",
          "Monthly SEO Performance Report",
        ],
      },
      {
        title: "Social Media Marketing",
        billingBadge: "Monthly",
        items: [
          "3 Platforms (Instagram, Facebook, LinkedIn)",
          "12 Posts, 4 Reels & 4 Stories per Month",
          "Monthly Content Calendar, Captions & Hashtag Research",
          "Profile Optimization & Basic Community Management",
          "Monthly Analytics Report",
        ],
      },
      {
        title: "Support & Revisions",
        billingBadge: "Included",
        items: [
          "3 Months Free Technical Support",
          "4 Website Design Revisions",
        ],
      },
    ],
    importantConditions: sharedBusinessConditions.filter(
      (condition) => !condition.toLowerCase().includes("video shooting")
    ),
    exclusions: [
      "Search engine rankings cannot be guaranteed, though all work follows current best practices.",
    ],
    faq: {
      heading: "Business Growth FAQs",
      intro:
        "Key details about the Premium – Business Growth package.",
      items: [
        {
          question: "What can I manage with the Custom Admin Dashboard?",
          answer:
            "The admin dashboard lets you manage key website content and blog posts without needing a developer for routine updates.",
        },
        {
          question: "Do you guarantee #1 Google rankings?",
          answer:
            "No ethical SEO provider can guarantee specific rankings because Google controls search algorithms. We focus on proven technical SEO, quality content, and white-hat link building to drive sustainable organic growth.",
        },
      ],
    },
    finalCta: {
      heading: "Scale Your Brand with Business Growth",
      subtitle:
        "Ready to combine a custom 12-page website, monthly SEO, and 3-platform social media? Reach out to get started.",
      primaryCta: {
        label: "Get Started",
        href: "/branding?package=Premium+%E2%80%93+Business+Growth#get-quote",
      },
      secondaryCta: {
        label: "Request a Quote",
        href: "/branding?package=Premium+%E2%80%93+Business+Growth+Quote#get-quote",
      },
    },
  },

  custom: {
    slug: "custom",
    canonicalPath: "/branding/custom",
    metadata: {
      title: "Enterprise Solutions | Custom Web App, SEO & Omnichannel Marketing",
      description:
        "Tailored digital solutions for businesses that require advanced software, comprehensive marketing strategies, and scalable digital infrastructure.",
      alternates: { canonical: "/branding/custom" },
    },
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Branding", href: "/branding" },
      { label: "Enterprise Solutions" },
    ],
    hero: {
      packageLabel: "Custom Package",
      title: "Enterprise Solutions",
      description:
        "Tailored digital solutions for businesses that require advanced software, comprehensive marketing strategies, and scalable digital infrastructure.",
      overviewNote:
        "All services, deliverables, pricing, timelines, and support arrangements are customized according to your specific business requirements.",
      highlights: [
        "Custom Website / Web Application, Database, APIs & Payment Gateway",
        "Custom Keyword Strategy, Advanced Technical & International SEO",
        "All Major Social Platforms — 20+ Posts, 8+ Reels & Influencer Coordination",
        "Google Ads, Retargeting & Dedicated Account Manager",
      ],
      primaryCta: {
        label: "Request a Custom Quote",
        href: "/branding?package=Custom+%E2%80%93+Enterprise+Solutions#get-quote",
      },
    },
    websiteSection: {
      id: "website-software-development",
      title: "Website and Software Development",
      billingBadge: "One-Time / Custom",
      intro:
        "Custom-engineered web platforms and business software designed around your workflows, integrations, and security standards.",
      items: [
        {
          title: "1. Fully Custom Website / Web Application",
          description:
            "Bespoke web applications or enterprise websites built from the ground up to support complex business logic and scale.",
        },
        {
          title: "2. Custom UI/UX Design",
          description:
            "Research-backed design systems and user journeys tailored to your brand identity and conversion goals.",
        },
        {
          title: "3. Custom Admin Dashboard",
          description:
            "Role-based dashboards to manage users, orders, content, analytics, and operational workflows in one place.",
        },
        {
          title: "4. Database Integration",
          description:
            "Structured, scalable database architecture to store and query customer, product, or operational data reliably.",
        },
        {
          title: "5. API and Third-Party Integrations",
          description:
            "Seamless connections with ERPs, CRMs, shipping providers, marketing automation, or internal software APIs.",
        },
        {
          title: "6. Payment Gateway Integration",
          description:
            "Secure checkout and recurring billing integrations supporting trusted payment gateways.",
        },
        {
          title: "7. Advanced Security Implementation",
          description:
            "Hardened authentication, data validation, access controls, and security best practices to protect business data.",
        },
        {
          title: "8. Performance Optimization",
          description:
            "Caching, code splitting, and server/front-end tuning for fast, reliable performance under high traffic.",
        },
      ],
    },
    domainHostingSection: {
      id: "domain-hosting",
      title: "Domain & Web Hosting",
      billingBadge: "Included",
      intro:
        "Scalable enterprise infrastructure, automated backup strategies, database management, and proactive server monitoring.",
      items: [
        {
          title: "Custom Domain Registration",
          description:
            "Domain registration and DNS configuration tailored to your brand and multi-region needs.",
        },
        {
          title: "VPS / Cloud / Dedicated Hosting",
          description:
            "Dedicated or cloud-hosted infrastructure sized for custom web applications and enterprise traffic.",
        },
        {
          title: "Custom Storage Allocation",
          description:
            "Flexible SSD/cloud storage scaled to match application data, media, and database growth.",
        },
        {
          title: "Scalable Bandwidth",
          description:
            "High-capacity bandwidth designed to absorb traffic spikes and multi-channel campaigns.",
        },
        {
          title: "Multiple Professional Email Accounts",
          description:
            "Department-wide domain email accounts configured for your organization.",
        },
        {
          title: "SSL Certificate",
          description:
            "Enterprise HTTPS encryption across web applications, APIs, and admin portals.",
        },
        {
          title: "Automated Backup Strategy",
          description:
            "Scheduled, automated recovery snapshots tailored to your operational continuity needs.",
        },
        {
          title: "Advanced Server Configuration",
          description:
            "Custom server environment tuning for security, runtime performance, and API reliability.",
        },
        {
          title: "Database Backup & Management",
          description:
            "Dedicated backup routines and maintenance for application databases.",
        },
        {
          title: "Server Monitoring",
          description:
            "Continuous uptime, resource, and health monitoring to detect and address issues early.",
        },
        {
          title: "Dedicated Technical Support",
          description:
            "Direct engineering-level hosting and infrastructure support.",
        },
      ],
    },
    seoSection: {
      id: "advanced-seo",
      title: "Advanced SEO",
      billingBadge: "Monthly / Custom",
      intro:
        "Enterprise-grade organic growth strategies spanning technical architecture, multi-market visibility, and conversion rate optimization.",
      items: [
        {
          title: "1. Custom Keyword Strategy",
          description:
            "Deep-dive keyword mapping across high-volume commercial terms, product categories, and buyer-journey stages.",
        },
        {
          title: "2. Advanced Technical SEO",
          description:
            "Crawl budget optimization, structured data/schema, log/index management, and Core Web Vitals engineering.",
        },
        {
          title: "3. Competitor Research",
          description:
            "Ongoing competitive intelligence to uncover market share opportunities and content/authority gaps.",
        },
        {
          title: "4. Content Marketing Strategy",
          description:
            "Editorial roadmaps designed to build topical authority and attract qualified organic demand.",
        },
        {
          title: "5. Blog and Article Creation",
          description:
            "Consistent production of authoritative, search-optimized articles and guides tailored to your industry.",
        },
        {
          title: "6. Quality Link Building Strategy",
          description:
            "High-authority digital PR and editorial outreach campaigns to strengthen domain trust.",
        },
        {
          title: "7. Local, National and International SEO",
          description:
            "Multi-location and multi-region SEO structures (including hreflang and regional targeting where needed).",
        },
        {
          title: "8. Conversion Rate Optimization",
          description:
            "Landing page and funnel refinements to turn more organic visitors into qualified leads or sales.",
        },
        {
          title: "9. Detailed SEO Reporting",
          description:
            "Executive-level reporting tied to rankings, organic pipeline, and conversion metrics.",
        },
      ],
    },
    smmSection: {
      id: "social-media-marketing",
      title: "Complete Social Media Marketing",
      billingBadge: "Monthly / Custom",
      platforms: ["All Major Social Media Platforms"],
      intro:
        "Full-scale social media management, creative production, and influencer coordination tailored to your brand.",
      note: "Final monthly post/reel volumes and creative scopes are finalized in your custom agreement.",
      items: [
        {
          title: "1. All Major Social Media Platforms",
          description:
            "Unified brand management across Instagram, Facebook, LinkedIn, YouTube, X, or other relevant channels.",
        },
        {
          title: "2. Custom Social Media Strategy",
          description:
            "Channel-specific content pillars, audience personas, and campaign calendars aligned with product launches.",
        },
        {
          title: "3. 20+ Social Media Posts per Month (as agreed)",
          description:
            "High-frequency, high-craft visual and carousel content tailored to your brand guidelines.",
        },
        {
          title: "4. 8+ Reels per Month (as agreed)",
          description:
            "Regular short-form video deliverables to maximize reach and engagement.",
        },
        {
          title: "5. Stories and Campaign Creatives",
          description:
            "Dedicated story sequences and promotional campaign assets.",
        },
        {
          title: "6. Community Management",
          description:
            "Active moderation, comment engagement, and brand-safe audience interaction.",
        },
        {
          title: "7. Influencer Marketing Coordination",
          description:
            "Outreach, briefing, and coordination with relevant creators to amplify brand campaigns.",
        },
        {
          title: "8. Social Media Analytics",
          description:
            "Cross-channel performance analysis to refine creative direction and ROI.",
        },
      ],
    },
    advertisingSection: {
      id: "advertising",
      title: "Omnichannel Paid Advertising",
      billingBadge: "Monthly / Custom",
      intro:
        "Full-funnel paid acquisition across Search and Social with retargeting and conversion attribution.",
      note: "Advertising budgets are paid separately by the client.",
      items: [
        {
          title: "1. Google Ads Management",
          description:
            "Search, Display, or Performance Max campaigns managed to capture high-intent demand.",
        },
        {
          title: "2. Retargeting Campaigns",
          description:
            "Re-engage website visitors and social engagers to recover missed conversions.",
        },
        {
          title: "3. Conversion Tracking",
          description:
            "End-to-end event, pixel, and goal tracking so ad spend is measured against real business outcomes.",
        },
      ],
    },
    supportSection: {
      id: "dedicated-support",
      title: "Dedicated Support and Governance",
      billingBadge: "Priority",
      intro:
        "Final deliverables, pricing, timelines, and support arrangements are decided after understanding your requirements.",
      items: [
        {
          title: "5. Dedicated Account Manager",
          description:
            "A single point of contact coordinating development, SEO, social media, and paid campaigns.",
        },
        {
          title: "6. Priority Technical Support",
          description:
            "Accelerated response times and proactive technical maintenance.",
        },
        {
          title: "7. Custom Monthly Reporting",
          description:
            "Tailored executive reports combining web performance, SEO, social, and paid ad ROI.",
        },
      ],
    },
    whatsIncludedSummary: [
      {
        title: "Website & Software Development",
        billingBadge: "One-Time / Custom",
        items: [
          "Fully Custom Website / Web Application",
          "Custom UI/UX Design & Custom Admin Dashboard",
          "Database, API & Third-Party Integrations",
          "Payment Gateway Integration",
          "Advanced Security & Performance Optimization",
        ],
      },
      {
        title: "Domain & Web Hosting",
        billingBadge: "Included",
        items: [
          "Custom Domain Registration & VPS / Cloud / Dedicated Hosting",
          "Custom Storage Allocation & Scalable Bandwidth",
          "Multiple Professional Email Accounts & SSL Certificate",
          "Automated Backup Strategy & Database Backup & Management",
          "Advanced Server Configuration, Server Monitoring & Dedicated Technical Support",
        ],
      },
      {
        title: "Advanced SEO",
        billingBadge: "Monthly",
        items: [
          "Custom Keyword Strategy & Advanced Technical SEO",
          "Competitor Research & Content Marketing Strategy",
          "Blog Creation & Quality Link Building Strategy",
          "Local, National and International SEO",
          "Conversion Rate Optimization & Detailed Reporting",
        ],
      },
      {
        title: "Complete Social Media Marketing",
        billingBadge: "Monthly",
        items: [
          "All Major Platforms & Custom Social Strategy",
          "20+ Posts & 8+ Reels per Month (as agreed)",
          "Stories, Campaign Creatives & Community Management",
          "Influencer Marketing Coordination & Analytics",
        ],
      },
      {
        title: "Advertising & Support",
        billingBadge: "Monthly + Dedicated",
        items: [
          "Google Ads & Retargeting Campaigns",
          "Conversion Tracking & Custom Monthly Reporting",
          "Dedicated Account Manager & Priority Technical Support",
        ],
      },
    ],
    importantConditions: [
      "Final deliverables, pricing, timelines, and support arrangements will be decided after understanding the client's requirements.",
      ...sharedBusinessConditions,
    ],
    exclusions: [
      "Media ad spend for Google Ads is billed separately by the platforms.",
      "Third-party software licenses and paid APIs depend on the agreed architecture.",
      "Professional video production or influencer fees are scoped separately unless agreed.",
    ],
    faq: {
      heading: "Enterprise Solutions FAQs",
      intro:
        "How our Custom – Enterprise Solutions engagement works.",
      items: [
        {
          question: "How is pricing and timeline determined for Custom Enterprise?",
          answer:
            "After a discovery call to understand your software architecture, integrations, target markets, and marketing volume, we provide a detailed scope, milestone timeline, and custom quotation.",
        },
        {
          question: "Can we bundle only web application development with SEO, or customize deliverables?",
          answer:
            "Yes. Every pillar in Enterprise Solutions—Website/Software, SEO, Social Media, and Paid Ads—is tailored to your exact business requirements.",
        },
        {
          question: "Who manages our day-to-day communication?",
          answer:
            "You are assigned a Dedicated Account Manager who coordinates our developers, SEO specialists, social media team, and ad strategists.",
        },
      ],
    },
    finalCta: {
      heading: "Let's Scope Your Custom Enterprise Solution",
      subtitle:
        "Share your goals and technical requirements with our team to receive a tailored roadmap, timeline, and custom quote.",
      primaryCta: {
        label: "Request a Custom Quote",
        href: "/branding?package=Custom+%E2%80%93+Enterprise+Solutions#get-quote",
      },
    },
  },
};

export const brandingPackageSlugs: BrandingPackageSlug[] = [
  "basic",
  "premium",
  "custom",
];
