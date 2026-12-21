import type { ServicePageContent } from "@/types";

export const contentMarketingService: ServicePageContent = {
  slug: "content-marketing",
  canonicalPath: "/services/content-marketing",
  metadata: {
    title:
      "Expert Content Marketing Services in India | Ranking By SEO",
    description:
      "Boost conversions and organic visibility with strategic content marketing services—covering editorial strategy, SEO copywriting, storytelling, multi-channel promotion, and performance reporting.",
    openGraph: {
      title:
        "Expert Content Marketing Services in India | Ranking By SEO",
      description:
        "Strategic content creation, SEO optimization, and multi-channel distribution built to attract organic traffic and convert buyers.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Expert Content Marketing Services in India",
      description:
        "Value-driven content marketing that grows rankings, engagement, and conversions.",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Digital Marketing Services", href: "/services" },
    { label: "Content Marketing Services" },
  ],
  hero: {
    h1: "Boost Your Conversions with Expert Content Marketing Services",
    intro:
      "Ranking By SEO is a premier content marketing agency in India. Our strategic content creation and promotion efforts expand your brand presence online through custom content roadmaps, persuasive copywriting, and SEO-aligned storytelling that resonates with your target audience.",
    primaryCta: { label: "See Case Studies", href: "/case-studies" },
    secondaryCta: { label: "Contact Us", href: "/#request-quote" },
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
    heading: "Professional Content Marketing Agency in India",
    items: [
      {
        id: "cm-customer-engagement",
        title: "Customer Engagement",
        description:
          "Our copywriters engage your audience with persuasive, helpful content tailored to buyer questions—sparking meaningful brand interactions and building lasting customer loyalty.",
        iconName: "Rocket",
      },
      {
        id: "cm-better-serp-rankings",
        title: "Better SERP Rankings",
        description:
          "Quality, search-optimized content is essential for earning top positions on search engine results pages. Every piece is structured around search intent and SEO best practices.",
        iconName: "TrendingUp",
      },
      {
        id: "cm-more-conversions",
        title: "More Conversions",
        description:
          "We pair value-driven storytelling with clear, compelling calls-to-action that guide prospects smoothly through the buying journey and turn visitors into customers.",
        iconName: "Target",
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
    heading: "What Features Should Be Included in Content Marketing Services?",
    intro:
      "Value-driven content is essential for online business growth. Content marketing establishes your digital footprint through research, production, distribution, and optimization:",
    items: [
      {
        id: "cm-competitor-research",
        title: "Competitor Research",
        iconName: "Search",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "We analyze competitors' content formats, keyword targeting, and editorial tone to uncover strengths, weaknesses, and topic gaps—helping your brand stand out with content that resonates with your audience.",
      },
      {
        id: "cm-strategy-development",
        title: "Strategy Development",
        iconName: "Target",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "Starting from your business goals and buyer personas, we map content pillars, distribution channels, and SEO best practices into a cohesive roadmap aligned with current market demand.",
      },
      {
        id: "cm-creation-expertise",
        title: "Content Creation Expertise",
        iconName: "FileText",
        imageSrc: "/images/rbs/organic_seo.png",
        description:
          "Our experienced writers produce blog posts, long-form guides, landing pages, infographics, and social copy tailored to your brand voice—informing readers while meeting search engine quality standards.",
      },
      {
        id: "cm-editorial-management",
        title: "Editorial Management",
        iconName: "Layers",
        imageSrc: "/images/rbs/off_page_seo.png",
        description:
          "Dedicated editorial managers maintain a structured content calendar, coordinate writers and reviewers, enforce brand consistency, and uphold strict quality control and on-time delivery.",
      },
      {
        id: "cm-distribution-promotion",
        title: "Distribution & Promotion",
        iconName: "Megaphone",
        imageSrc: "/images/rbs/ecommerce_seo.png",
        description:
          "Great content needs strategic distribution. We amplify your assets across social media, email newsletters, digital PR, and targeted paid channels so your content reaches high-intent audiences.",
      },
      {
        id: "cm-creative-storytelling",
        title: "Creative Storytelling",
        iconName: "Sparkles",
        imageSrc: "/images/rbs/local_seo.png",
        description:
          "We craft authentic narratives rooted in real customer examples and brand values—making your messaging memorable, building emotional trust, and inspiring readers to take action.",
      },
      {
        id: "cm-technical-optimization",
        title: "Technical Optimization",
        iconName: "Code2",
        imageSrc: "/images/rbs/seo_consulting_services.png",
        description:
          "Every piece is technically tuned with clean heading hierarchy, keyword integration, meta tags, descriptive alt text, internal links, and accessibility best practices for maximum search visibility.",
      },
      {
        id: "cm-performance-optimization",
        title: "Content Performance Optimization",
        iconName: "TrendingUp",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "Using analytics, CTR tracking, and conversion metrics, we identify top-performing formats and run A/B tests on headlines and CTAs so your content library keeps improving over time.",
      },
      {
        id: "cm-analysis-reports",
        title: "Analysis & Reports",
        iconName: "BarChart3",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "Transparent content reports highlight organic traffic, engagement, and conversion impact alongside actionable recommendations to refine your ongoing content strategy.",
      },
    ],
  },
  whyChooseUs: {
    heading: "Why Choose Our Content Marketing Services?",
    intro:
      "Ranking By SEO is a content marketing agency in India with over a decade of experience helping brands establish topical authority and convert organic readers into customers.",
    imageSrc: "/images/rbs/mainimage-1.webp",
    imageAlt: "Ranking By SEO content marketing team",
    items: [
      {
        number: "1",
        title: "CUSTOM STRATEGY",
        description:
          "We build business-specific content plans aligned with your commercial goals and target audience—driving high engagement and measurable market growth.",
      },
      {
        number: "2",
        title: "ATTRACT ORGANIC TRAFFIC",
        description:
          "Our copywriters pair helpful, problem-solving content with proven SEO techniques so prospective buyers discover your brand organically in search results.",
      },
      {
        number: "3",
        title: "SEO CONTENT CREATION",
        description:
          "We target high-value audience keywords and timely industry topics to craft blog posts and landing pages that climb search rankings and expand visibility.",
      },
      {
        number: "4",
        title: "TRANSPARENT REPORTS",
        description:
          "Clear performance reports track traffic, engagement, and conversions generated by your content—enabling data-backed optimizations that maximize ROI.",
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
      "We value customer feedback as it inspires us to consistently improve the quality of our services. Here is what our happy clients have to say about our content marketing services:",
    items: [
      {
        id: "cm-fix-bad-debt",
        quote:
          "Our website wasn't getting enough visitors and feedback showed our content wasn't engaging. Choosing Ranking By SEO's content marketing services doubled our user engagement with relevant, compelling articles for our audience.",
        name: "Fix Bad Debt",
        company: "Fix Bad Debt",
        photoSrc: "/images/rbs/Kyle-Nelson.png",
      },
      {
        id: "cm-jaskaran",
        quote:
          "Thanks to Ranking By SEO's content marketing strategies, our website saw a significant boost in organic traffic. Their content built trust and credibility with our audience, attracting more qualified leads and increasing sales.",
        name: "Jaskaran",
        company: "Spiffyclean.com.au",
        photoSrc: "/images/rbs/2-2-1.webp",
      },
    ],
  },
  accordions: [
    {
      id: "cm-process",
      heading: "Our Process After You Choose Our Content Marketing Service",
      intro:
        "Ranking By SEO follows a structured, data-backed content marketing workflow to plan, produce, promote, and optimize high-performing content assets:",
      items: [
        {
          id: "cm-proc-market-research",
          title: "1. Market Research",
          paragraphs: [
            "We analyze industry trends, audience demographics, and competitor messaging to understand what content formats and topics resonate most in your market.",
            "By mapping audience pain points and search intent, we uncover content gaps that attract qualified prospects to your site.",
          ],
        },
        {
          id: "cm-proc-audience-competition",
          title: "2. Audience & Competition Research",
          paragraphs: [
            "We profile your ideal buyers—their questions, preferences, and objections—while benchmarking competitors' top-performing pages to spot opportunities where your brand can deliver deeper value.",
          ],
        },
        {
          id: "cm-proc-strategy-dev",
          title: "3. Strategy Development",
          paragraphs: [
            "Research insights are translated into a custom content action plan defining target personas, editorial pillars, SEO best practices, publishing cadence, and measurable KPIs.",
          ],
        },
        {
          id: "cm-proc-keyword-research",
          title: "4. Keyword Research",
          paragraphs: [
            "We identify high-intent head terms and long-tail search queries by evaluating search volume, competition, and buyer intent—ensuring every article targets meaningful organic demand.",
          ],
        },
        {
          id: "cm-proc-content-calendar",
          title: "5. Content Calendar",
          paragraphs: [
            "A structured editorial calendar outlines topics, formats, publish dates, and distribution channels in advance—keeping production consistent while leaving room for timely industry trends.",
          ],
        },
        {
          id: "cm-proc-creation-optimization",
          title: "6. Content Creation & Optimization",
          paragraphs: [
            "Our SEO writers craft informative blog posts, articles, landing pages, and social assets optimized with target keywords, meta tags, clean headings, and strategic internal linking.",
          ],
        },
        {
          id: "cm-proc-promotion",
          title: "7. Content Promotion",
          paragraphs: [
            "We distribute published content across websites, social channels, email campaigns, and targeted outreach—collaborating with industry communities to expand reach and referral traffic.",
          ],
        },
        {
          id: "cm-proc-content-audit",
          title: "8. Existing Content Audit & Optimization",
          paragraphs: [
            "We audit your existing pages to evaluate traffic and ranking performance, refreshing outdated articles, improving CTAs and visuals, and consolidating duplicate content.",
          ],
        },
        {
          id: "cm-proc-performance-monitoring",
          title: "9. Performance Monitoring",
          paragraphs: [
            "Using analytics tools, we monitor organic sessions, engagement rates, keyword rankings, and conversions—adapting topics and formats in real time based on what performs best.",
          ],
        },
        {
          id: "cm-proc-transparent-reports",
          title: "10. Transparent Reports",
          paragraphs: [
            "You receive clear, easy-to-read reports detailing traffic, engagement, conversion impact, and actionable next steps to guide ongoing content investment.",
          ],
        },
      ],
    },
    {
      id: "cm-maximize-awareness",
      heading: "Maximize Your Brand Awareness with Our Content Marketing Agency",
      intro:
        "Ranking By SEO is a leading content marketing agency in India delivering result-driven content that elevates your online presence. Here is a look at the key benefits you gain with our services:",
      columns: 2,
      items: [
        {
          id: "cm-ben-custom-strategy",
          title: "Custom Marketing Strategy",
          paragraphs: [
            "We analyze your target audience and market dynamics to build a custom content roadmap aligned with your brand voice—ensuring every piece serves a clear business purpose.",
          ],
        },
        {
          id: "cm-ben-social-presence",
          title: "Better Social Media Presence",
          paragraphs: [
            "Our team creates engaging, shareable social media content tailored to each platform's format and audience expectations to spark interaction and grow your followers.",
          ],
        },
        {
          id: "cm-ben-better-exposure",
          title: "Better Exposure",
          paragraphs: [
            "SEO-aligned content, social posts, and email copy expand your visibility across multiple channels—ranking higher in search results and reaching more prospective buyers.",
          ],
        },
        {
          id: "cm-ben-content-optimization",
          title: "Content Optimization",
          paragraphs: [
            "We apply SEO best practices and schedule regular content updates so your key pages maintain strong search performance and stay relevant over the long term.",
          ],
        },
        {
          id: "cm-ben-brand-identity",
          title: "Build a Strong Brand Identity",
          paragraphs: [
            "Consistent, high-quality messaging communicates your values clearly—differentiating your brand from competitors and building an authentic connection with readers.",
          ],
        },
        {
          id: "cm-ben-value-driven",
          title: "Value-Driven Content",
          paragraphs: [
            "We craft informative, engaging pieces tailored to your ideal customers' real interests—earning higher reader attention and stronger audience engagement.",
          ],
        },
        {
          id: "cm-ben-attract-leads",
          title: "Attract Leads & Conversions",
          paragraphs: [
            "Informative content that solves audience pain points guides visitors naturally through the buying journey, increasing qualified leads and conversion rates.",
          ],
        },
        {
          id: "cm-ben-affordable-plans",
          title: "Affordable Plans",
          paragraphs: [
            "Flexible monthly content marketing packages adapt to different budgets and growth stages—allowing you to invest steadily while maximizing ROI.",
          ],
        },
        {
          id: "cm-ben-credibility-trust",
          title: "Build Credibility & Trust",
          paragraphs: [
            "Consistent, insightful publishing establishes your brand as an authoritative voice in your industry and positions your business as a trusted go-to resource.",
          ],
        },
        {
          id: "cm-ben-transparent-reports",
          title: "Transparent Reports",
          paragraphs: [
            "Detailed performance reports track traffic, engagement, and conversions generated by your content—giving you complete visibility into campaign ROI.",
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
        id: "cm-cs-1",
        metric: "645%",
        metricLabel: "Website Sales",
        industry: "Printing",
        serviceTag: "SEO",
        logoSrc: "/images/rbs/k12-print.png",
        ctaLabel: "See case study",
        href: "/case-studies/printing-seo",
      },
      {
        id: "cm-cs-2",
        metric: "879%",
        metricLabel: "Website Leads",
        industry: "Property",
        serviceTag: "RealEstate SEO",
        logoSrc: "/images/rbs/Foreclosuresdaily-1.png",
        ctaLabel: "See case study",
        href: "/case-studies/real-estate-seo",
      },
      {
        id: "cm-cs-3",
        metric: "569%",
        metricLabel: "Website Sales",
        industry: "Medical & Dental",
        serviceTag: "HealthCare SEO",
        logoSrc: "/images/rbs/ygs.png",
        ctaLabel: "See case study",
        href: "/case-studies/healthcare-seo",
      },
    ],
  },
  faq: {
    heading: "Frequently Asked Questions",
    intro:
      "Have questions about content strategy, SEO copywriting, or measuring ROI? Here are answers to the most common questions about our content marketing services:",
    items: [
      {
        question: "What are Content Marketing Services?",
        answer:
          "Content marketing services span strategy, creation, optimization, and distribution of valuable content—attracting your target audience, building brand awareness, and driving long-term sales.",
      },
      {
        question: "How can a content marketing agency benefit my business?",
        answer:
          "A content marketing agency boosts brand visibility and credibility by publishing content tailored to audience needs, driving higher organic traffic and more qualified conversions.",
      },
      {
        question: "What types of content do your content marketing experts create?",
        answer:
          "Our specialists write SEO blog posts, persuasive website and landing page copy, social media content, and infographics aligned with your brand's long-term growth goals.",
      },
      {
        question: "How does your content marketing agency measure success?",
        answer:
          "We track clear KPIs including organic traffic, conversions, engagement rate, and social media impact—continuously analyzing performance to keep campaigns on track.",
      },
      {
        question: "How do you develop a content marketing strategy?",
        answer:
          "We combine thorough market and audience research with competitor content analysis to build a custom content plan designed to outperform competitors in your niche.",
      },
      {
        question: "Can you help with SEO optimization in content?",
        answer:
          "Yes. Our team aligns every piece with search intent using targeted keywords, on-page SEO structure, and optimized meta tags so your content reaches the right audience in search.",
      },
      {
        question:
          "What is the difference between a content writing agency and a content marketing agency?",
        answer:
          "A content writing agency focuses mainly on producing written copy, whereas a content marketing agency handles end-to-end strategy, SEO, distribution, and promotion to achieve broader business goals.",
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
        id: "cm-blog-1",
        title:
          "Content Consolidation: How to Reduce Content Overlap and Boost Ranking",
        date: "October 22, 2026",
        excerpt:
          "Businesses today publish more content in hopes of improving their search visibility. But it doesn't...",
        imageSrc: "/images/blog/content-consolidation.svg",
        ctaLabel: "Read More",
        href: "/blog/query-fan-out-explained",
      },
      {
        id: "cm-blog-2",
        title:
          "Content Decay: Best Practices for Revitalizing Underperforming Content",
        date: "October 8, 2026",
        excerpt:
          "Have you ever wondered why your blog post that was driving tons of traffic suddenly...",
        imageSrc: "/images/blog/content-decay.svg",
        ctaLabel: "Read More",
        href: "/blog/monitor-brand-in-ai-search",
      },
      {
        id: "cm-blog-3",
        title:
          "Content Syndication: How to Republish Content Without Hurting SEO",
        date: "September 28, 2026",
        excerpt:
          "Publishing a piece of content is only the first step. Distributing content to other platforms...",
        imageSrc: "/images/blog/content-syndication.svg",
        ctaLabel: "Read More",
        href: "/blog/schema-for-ecommerce",
      },
    ],
  },
};
