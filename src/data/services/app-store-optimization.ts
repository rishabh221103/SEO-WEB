import type { ServicePageContent } from "@/types";

export const appStoreOptimizationService: ServicePageContent = {
  slug: "app-store-optimization",
  canonicalPath: "/services/app-store-optimization",
  metadata: {
    title:
      "Comprehensive App Store Optimization (ASO) Services | Ranking By SEO",
    description:
      "Increase app visibility, keyword rankings, and organic downloads on Google Play and the Apple App Store with data-driven App Store Optimization (ASO) services.",
    openGraph: {
      title:
        "Comprehensive App Store Optimization (ASO) Services | Ranking By SEO",
      description:
        "Keyword optimization, creative A/B testing, localization, and review management for mobile apps.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Comprehensive App Store Optimization (ASO) Services",
      description:
        "Boost organic app downloads and conversion rates with proven ASO strategies.",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Digital Marketing Services", href: "/services" },
    { label: "ASO Services" },
  ],
  hero: {
    h1: "Comprehensive App Store Optimization (ASO) Services",
    intro:
      "Ranking By SEO delivers tailored App Store Optimization (ASO) services in India to improve your app's rankings, discoverability, and organic downloads across major app stores. Our specialists combine keyword intelligence, creative testing, and conversion optimization to drive sustainable app growth.",
    primaryCta: { label: "See Case Studies", href: "/case-studies" },
    secondaryCta: { label: "See Packages", href: "/packages/aso" },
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
    heading:
      "Boost Your App Downloads with Professional App Store Optimization Services",
    items: [
      {
        id: "aso-max-visibility",
        title: "Maximum App Visibility",
        description:
          "Stand out in crowded app marketplaces. We optimize metadata and store assets so high-intent users discover your app easily in search results and category charts.",
        iconName: "Rocket",
      },
      {
        id: "aso-organic-downloads",
        title: "Organic Downloads",
        description:
          "Using proven ASO frameworks, we attract genuine users actively searching for your app's capabilities—growing organic installs steadily without over-relying on paid ads.",
        iconName: "TrendingUp",
      },
      {
        id: "aso-custom-solutions",
        title: "Custom Solutions",
        description:
          "Every mobile app has distinct goals and competitors. We build tailored optimization roadmaps aligned with your category, target audience, and growth targets.",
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
    heading: "Important Features of App Store Optimization Services",
    intro:
      "App store optimization is essential for boosting your app's visibility and downloads. Here is a look at the core features that drive a successful ASO campaign:",
    items: [
      {
        id: "aso-keyword-research",
        title: "Keyword Research and Analysis",
        iconName: "Search",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "We analyze search volume, competition, and user intent across app stores to pinpoint high-traffic keywords—aligning your store listing with exact user search behavior.",
      },
      {
        id: "aso-title-description",
        title: "App Title and Description Optimization",
        iconName: "FileText",
        imageSrc: "/images/rbs/organic_seo.png",
        description:
          "We craft compelling, keyword-rich app titles, subtitles, and persuasive descriptions that communicate your value proposition clearly and improve store search rankings.",
      },
      {
        id: "aso-icon-screenshots",
        title: "App Icon and Screenshots Optimization",
        iconName: "Sparkles",
        imageSrc: "/images/rbs/ecommerce_seo.png",
        description:
          "Eye-catching icons and benefit-focused screenshots lift store conversion rates. We align visual assets with your brand and refine them through iterative A/B testing.",
      },
      {
        id: "aso-ratings-reviews",
        title: "Ratings and Reviews Management",
        iconName: "Star",
        imageSrc: "/images/rbs/off_page_seo.png",
        description:
          "We implement user-friendly review prompts, monitor sentiment trends, and reply constructively to user feedback—strengthening ratings, trust, and store ranking signals.",
      },
      {
        id: "aso-localization",
        title: "Localization",
        iconName: "Globe",
        imageSrc: "/images/rbs/local_seo.png",
        description:
          "We adapt keywords, descriptions, and visual assets for regional languages and cultural preferences—unlocking global app store reach and higher international installs.",
      },
      {
        id: "aso-updates-maintenance",
        title: "App Updates and Maintenance",
        iconName: "Layers",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "Regular updates, clear release notes, and ongoing store maintenance keep your app competitive, compatible with new OS releases, and engaging for returning users.",
      },
      {
        id: "aso-competitor-analysis",
        title: "Competitor Analysis",
        iconName: "Target",
        imageSrc: "/images/rbs/seo_consulting_services.png",
        description:
          "We track competitor listings, keyword rankings, creative updates, and category positioning so you can capitalize on market gaps and stay ahead.",
      },
      {
        id: "aso-ab-testing",
        title: "A/B Testing",
        iconName: "BarChart3",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "Structured experiments compare variations of icons, screenshots, titles, and copy to identify the highest-converting store listing combinations.",
      },
      {
        id: "aso-performance-reporting",
        title: "Performance Tracking and Reporting",
        iconName: "TrendingUp",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "We monitor impressions, store conversion rates, downloads, and retention—delivering clear reports with actionable next steps for sustained app growth.",
      },
    ],
  },
  whyChooseUs: {
    heading: "Why Choose Our App Store Optimization Company?",
    intro:
      "Ranking By SEO offers specialized app store optimization services in India to grow your app's visibility, downloads, and user retention:",
    imageSrc: "/images/rbs/mainimage-1.webp",
    imageAlt: "Ranking By SEO app store optimization team",
    items: [
      {
        number: "1",
        title: "EXPERIENCED TEAM",
        description:
          "Our seasoned ASO specialists understand app store ranking algorithms and category dynamics, crafting tailored strategies for your app.",
      },
      {
        number: "2",
        title: "TARGETED ASO SERVICES",
        description:
          "Through focused keyword optimization and store listing enhancements, we help your app stand out in competitive marketplaces and attract qualified installs.",
      },
      {
        number: "3",
        title: "MAXIMUM ROI",
        description:
          "Data-backed experiments and continuous optimization drive sustainable organic download growth while lowering overall user acquisition costs.",
      },
      {
        number: "4",
        title: "PROFESSIONAL SUPPORT",
        description:
          "A dedicated account manager keeps you informed from initial audit through ongoing optimization with responsive, transparent communication.",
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
      "Customer feedback matters to us. We believe it to be one of the driving factors for our success. Check out what our customers have to say about our quality of services:",
    items: [
      {
        id: "aso-sahba",
        quote:
          "Ranking By SEO's app store optimization services exceeded my expectations. My app's visibility jumped, organic downloads surged, and positive reviews strengthened our credibility.",
        name: "Sahba Hadipour",
        company: "figgwealth.com",
        photoSrc: "/images/rbs/Kyle-Nelson.png",
      },
      {
        id: "aso-henry",
        quote:
          "The Ranking By SEO team delivered valuable insights and tailored ASO strategies for our app—attracting more users and improving the overall store experience.",
        name: "Henry",
        company: "Pizarea.com",
        photoSrc: "/images/rbs/2-2-1.webp",
      },
    ],
  },
  accordions: [
    {
      id: "aso-process",
      heading:
        "Our Process After You Choose Our App Store Optimization Services",
      intro:
        "Ranking By SEO follows a thorough, end-to-end ASO workflow from initial discovery to ongoing experimentation and reporting:",
      items: [
        {
          id: "aso-proc-discussion",
          title: "1. Project Discussion",
          paragraphs: [
            "We begin by reviewing your app's core features, unique value proposition, target audience, and current store performance to align ASO priorities with your growth goals.",
          ],
        },
        {
          id: "aso-proc-market-research",
          title: "2. Market Research & Analysis",
          paragraphs: [
            "Our team analyzes category dynamics, competitor positioning, and user search behavior so your store listing speaks directly to audience needs.",
          ],
        },
        {
          id: "aso-proc-keyword-research",
          title: "3. Keyword Research",
          paragraphs: [
            "We evaluate search volume, difficulty, and intent to build a prioritized keyword set for your app title, subtitle, keyword field, and description.",
          ],
        },
        {
          id: "aso-proc-title-description",
          title: "4. Title and Description Optimization",
          paragraphs: [
            "We balance keyword placement with persuasive readability so your listing ranks strongly in store search and clearly communicates app benefits.",
          ],
        },
        {
          id: "aso-proc-icon-screenshots",
          title: "5. App Icon & Screenshot Optimization",
          paragraphs: [
            "We refine your app icon and feature-highlighting screenshots to create an eye-catching first impression that lifts store page conversion rates.",
          ],
        },
        {
          id: "aso-proc-video",
          title: "6. Video Production",
          paragraphs: [
            "Engaging app preview videos and walkthroughs demonstrate real functionality right in the store listing—boosting user confidence and installs.",
          ],
        },
        {
          id: "aso-proc-localization",
          title: "7. App Localization",
          paragraphs: [
            "We localize metadata, keywords, and visual callouts for priority international markets so users discover and trust your app in their native language.",
          ],
        },
        {
          id: "aso-proc-backlinks",
          title: "8. Backlinks Campaigns",
          paragraphs: [
            "We build authoritative external backlinks and app mentions from relevant tech blogs, roundups, and industry publications to strengthen store authority and referral installs.",
          ],
        },
        {
          id: "aso-proc-reviews",
          title: "9. Ratings & Reviews Management",
          paragraphs: [
            "We help encourage satisfied users to leave ratings, monitor review sentiment, and craft timely responses that demonstrate active product care.",
          ],
        },
        {
          id: "aso-proc-ab-testing",
          title: "10. A/B Testing",
          paragraphs: [
            "Continuous A/B testing of icons, screenshots, titles, and messaging uncovers what drives the highest conversion rates for your audience.",
          ],
        },
        {
          id: "aso-proc-monitoring",
          title: "11. Performance Monitoring",
          paragraphs: [
            "We track keyword rankings, impressions, store conversion rates, downloads, and retention metrics to spot optimization opportunities quickly.",
          ],
        },
        {
          id: "aso-proc-reporting",
          title: "12. Reporting",
          paragraphs: [
            "Transparent, easy-to-read reports summarize ASO activities, keyword movement, download growth, and next-step recommendations.",
          ],
        },
      ],
    },
    {
      id: "aso-enhance-visibility",
      heading:
        "Enhance Your App Visibility with Premium App Store Optimization Services",
      intro:
        "Our app store optimization services are built to expand discoverability and organic installs. Here is a breakdown of the key benefits you gain:",
      columns: 2,
      items: [
        {
          id: "aso-ben-target-audience",
          title: "Reach Your Target Audience",
          paragraphs: [
            "Targeted keyword and listing optimization connects your app with users actively looking for your features—improving both install volume and post-install engagement.",
          ],
        },
        {
          id: "aso-ben-top-rankings",
          title: "Get Top Rankings on App Stores",
          paragraphs: [
            "Proven metadata and conversion optimizations help your app climb search results across major app stores while adapting smoothly to algorithm updates.",
          ],
        },
        {
          id: "aso-ben-max-downloads",
          title: "Maximize Your App Downloads",
          paragraphs: [
            "By aligning keywords, descriptions, icons, and screenshots, we create a compelling store experience that turns views into downloads.",
          ],
        },
        {
          id: "aso-ben-beat-competition",
          title: "Beat Your Competition",
          paragraphs: [
            "Ongoing competitor monitoring helps us identify category opportunities and implement sharper ASO tactics that keep your app ahead.",
          ],
        },
        {
          id: "aso-ben-minimize-uac",
          title: "Minimize User Acquisition Costs",
          paragraphs: [
            "Growing organic app store traffic reduces dependence on paid install campaigns—delivering more cost-efficient user acquisition over time.",
          ],
        },
        {
          id: "aso-ben-boost-roi",
          title: "Boost Your Conversions & ROI",
          paragraphs: [
            "By analyzing store funnel metrics and user behavior, we remove conversion bottlenecks to lift install rates and overall marketing ROI.",
          ],
        },
        {
          id: "aso-ben-sustainable-visibility",
          title: "Sustainable App Visibility",
          paragraphs: [
            "We focus on sustainable optimization practices that preserve long-term app store visibility—adapting proactively to algorithm updates and category shifts.",
          ],
        },
        {
          id: "aso-ben-data-driven",
          title: "Data-Driven Optimization",
          paragraphs: [
            "Every optimization decision is backed by analytics and real-time store insights—pinpointing high-impact opportunities to lift visibility and user engagement.",
          ],
        },
        {
          id: "aso-ben-cost-effective",
          title: "Cost-Effective Services",
          paragraphs: [
            "Flexible, transparent ASO pricing plans deliver strong ROI so you can grow organic app downloads without overextending your marketing budget.",
          ],
        },
        {
          id: "aso-ben-transparent-reporting",
          title: "Transparent Reporting",
          paragraphs: [
            "Clear, comprehensive performance reports keep you informed on keyword rankings, store impressions, and install growth at every turn.",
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
        id: "aso-cs-1",
        metric: "645%",
        metricLabel: "Website Sales",
        industry: "Printing",
        serviceTag: "SEO",
        logoSrc: "/images/rbs/k12-print.png",
        ctaLabel: "See case study",
        href: "/case-studies/printing-seo",
      },
      {
        id: "aso-cs-2",
        metric: "879%",
        metricLabel: "Website Leads",
        industry: "Property",
        serviceTag: "RealEstate SEO",
        logoSrc: "/images/rbs/Foreclosuresdaily-1.png",
        ctaLabel: "See case study",
        href: "/case-studies/real-estate-seo",
      },
      {
        id: "aso-cs-3",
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
    heading: "Frequently asked questions",
    intro:
      "Check out the following most commonly asked questions regarding our app store optimization services. If you have any additional queries, feel free to reach out to us.",
    items: [
      {
        question: "What are app store optimization services?",
        answer:
          "ASO services are strategies designed to improve app visibility in app stores—optimizing metadata, keywords, visuals, and store elements to lift downloads and user engagement.",
      },
      {
        question: "Does Ranking By SEO promote mobile apps?",
        answer:
          "Yes. Ranking By SEO offers app store optimization services to help clients promote mobile apps, improve store search visibility, and increase organic downloads.",
      },
      {
        question: "How do you optimize mobile apps for top rankings?",
        answer:
          "We conduct thorough keyword research, optimize app titles and descriptions with relevant keywords, and refine app icons and screenshots to lift engagement and retention.",
      },
      {
        question: "Are you familiar with the latest ASO techniques?",
        answer:
          "Yes. Our team stays current with evolving app store algorithms, best practices, and emerging ASO trends to help client apps achieve top store rankings.",
      },
      {
        question: "Do you have ASO experience in my industry?",
        answer:
          "Yes. We have ASO experience across diverse industries and conduct detailed niche research to tailor strategies to your app's specific market.",
      },
      {
        question: "Will you conduct a paid promotion for my app?",
        answer:
          "Our core ASO services focus on organic visibility, and we can also run paid app promotion campaigns to complement ASO and accelerate downloads across target demographics.",
      },
      {
        question: "What is your reporting process for ASO services?",
        answer:
          "We provide detailed weekly and monthly reports covering app downloads, user engagement, keyword rankings, and store conversion rates.",
      },
      {
        question: "Do you sign a non-disclosure agreement (NDA)?",
        answer:
          "Yes. We sign NDAs with our clients to safeguard proprietary data and protect your intellectual property assets.",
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
        id: "aso-blog-1",
        title:
          "App Store SEO: How to Analyze Reasons for Drop in Traffic and Ways to Improve ASO",
        date: "February 17, 2020",
        excerpt:
          "With more than 2 million mobile applications in the major app stores, getting your application...",
        imageSrc: "/images/blog/query-fan-out.jpg",
        ctaLabel: "Read More",
        href: "/blog/query-fan-out-explained",
      },
      {
        id: "aso-blog-2",
        title: "11 App Store Optimization Mistakes That You Must Avoid",
        date: "July 19, 2017",
        excerpt:
          "Avoid common metadata, keyword, and creative pitfalls that hold back your app store rankings...",
        imageSrc: "/images/blog/AI-search-monitoring.jpg",
        ctaLabel: "Read More",
        href: "/blog/monitor-brand-in-ai-search",
      },
      {
        id: "aso-blog-3",
        title: "Schema for Ecommerce: Structured Data That Boosts Organic Visibility",
        date: "April 24, 2026",
        excerpt:
          "Use structured app and product markup to strengthen cross-channel organic visibility...",
        imageSrc: "/images/blog/automotive-ppc.svg",
        ctaLabel: "Read More",
        href: "/blog/schema-for-ecommerce",
      },
    ],
  },
};
