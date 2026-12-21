import type { ServicePageContent } from "@/types";

export const pinterestMarketingService: ServicePageContent = {
  slug: "pinterest-marketing",
  canonicalPath: "/services/pinterest-marketing",
  metadata: {
    title: "Affordable Pinterest Marketing Services in India | Ranking By SEO",
    description:
      "Elevate your brand presence, drive referral traffic, and boost eCommerce conversions with affordable Pinterest marketing services in India.",
    openGraph: {
      title: "Affordable Pinterest Marketing Services | Ranking By SEO",
      description:
        "Visual Pins, curated boards, Rich Pins, and Promoted Pin campaigns built for traffic and sales.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Affordable Pinterest Marketing Services | Ranking By SEO",
      description:
        "Drive high-intent visual discovery traffic and conversions with Pinterest marketing.",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Digital Marketing Services", href: "/services" },
    { label: "Social Media Marketing", href: "/services/social-media-marketing" },
    { label: "Pinterest Marketing" },
  ],
  hero: {
    h1: "Affordable Pinterest Marketing Services",
    intro:
      "Ranking By SEO is your top choice for effective Pinterest Marketing Services in India. Our Pinterest experts create visually arresting boards and captivating Pins that are strategically designed to elevate your brand's presence, drive quality traffic, and extend your digital influence. Whether your goal is amplifying sales or boosting brand recognition, our proven Pinterest marketing strategy ensures concrete and consistent results in record time.",
    primaryCta: { label: "See Case Studies", href: "/case-studies" },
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
  threeFeatures: {
    heading:
      "Boost Your Business Growth with Our Best Pinterest Marketing Services in India",
    items: [
      {
        id: "pin-brand-awareness",
        title: "Maximize Brand Awareness",
        description:
          "Our Expert Pinterest Marketing Specialists create great-looking pins that capture audiences' attention. We optimize each pin with the best SEO-rich descriptions along with the strategic keywords to gain more visibility. Our Best Pinterest Marketing Services in India ensure your content reaches and resonates with your target audience.",
        iconName: "Megaphone",
      },
      {
        id: "pin-website-traffic",
        title: "Drive More Website Traffic",
        description:
          "The Professional Pinterest Marketing Agency team implements proven tactics that will drive quality traffic to your website. We create actionable pins and optimize board structures with the aim of maximum visibility. With continuous tracking and analysis of your traffic patterns, our India-based Pinterest Marketing Specialists guarantee an improvement in performance in conversions.",
        iconName: "TrendingUp",
      },
      {
        id: "pin-conversions",
        title: "Boost Your Conversions",
        description:
          "Our Expert Pinterest Marketing Services transform views into measurable business results. We develop conversion-optimized pins and drive strategic call-to-actions. Being one of the Best Pinterest Marketing Agencies in India, your pins will garner attention and drive meaningful business growth.",
        iconName: "BadgeDollarSign",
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
    heading: "What Features Should Be Included in Pinterest Marketing Services?",
    intro:
      "Pinterest has emerged as a widely embraced social media channel with staggering 400 million monthly active users. Businesses can promote their products and services on this platform to boost their presence. Here are the features that should be a part of Pinterest marketing services:",
    items: [
      {
        id: "pin-profile-optimization",
        title: "Profile Optimization",
        iconName: "Settings",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "Pinterest Profile Optimization is essential for increasing visibility and engagement for your brand. We craft a stellar business profile with compelling descriptions, engaging cover imagery, relevant search keywords, and strategic interlinking to your website and other social channels.",
      },
      {
        id: "pin-board-creation",
        title: "Board Creation and Curation",
        iconName: "Layers",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "Board creation and curation involve developing themed boards aligned with your brand and audience interests, populated with visually appealing pins showcasing products and expertise, and optimized with keyword-rich board titles and descriptions.",
      },
      {
        id: "pin-content-scheduling",
        title: "Content Creation and Scheduling",
        iconName: "Calendar",
        imageSrc: "/images/rbs/local_seo.png",
        description:
          "Around 85% of weekly users make a purchase from Pinterest pins. Creating visually appealing, brand-aligned pins with seasonal keyword optimization and strategic scheduling ensures your content publishes at peak times for maximum reach.",
      },
      {
        id: "pin-keyword-optimization",
        title: "Keyword Optimization",
        iconName: "Search",
        imageSrc: "/images/rbs/organic_seo.png",
        description:
          "Pinterest offers Rich Pins such as Product Pins, Recipe Pins, and Article Pins that enhance user experience and drive higher click-through rates. We implement Rich Pins accurately so pricing, stock, and metadata stay up-to-date and conversion-ready.",
      },
      {
        id: "pin-analytics-reporting",
        title: "Analytics and Reporting",
        iconName: "BarChart3",
        imageSrc: "/images/rbs/seo_consulting_services.png",
        description:
          "Detailed analytics and comprehensive reporting monitor impressions, engagement, and total audience across your pins, boards, and profile—unlocking actionable insights to refine strategies and pinpoint areas of improvement.",
      },
      {
        id: "pin-advertising-campaigns",
        title: "Pinterest Advertising Campaigns",
        iconName: "Megaphone",
        imageSrc: "/images/rbs/ecommerce_seo.png",
        description:
          "Research shows Pinterest delivers a 32% higher Return on Advertising Spend (ROAS) compared to alternative platforms. We build Promoted Pin campaigns with demographic, interest, and keyword targeting so your ads reach receptive buyers.",
      },
    ],
  },
  whyChooseUs: {
    heading: "Why Choose Our Pinterest Marketing Services?",
    intro:
      "Pinterest is a valuable tool for businesses that want to improve their brand reach in record time. At Ranking By SEO, we help you make the most out of their platform through proven marketing strategies tailored to your audience on Pinterest. Here is why you should choose our Pinterest marketing services in India:",
    imageSrc: "/images/rbs/mainimage-1.webp",
    imageAlt: "Ranking By SEO Pinterest marketing team",
    items: [
      {
        number: "1",
        title: "INDUSTRY EXPERTISE",
        description:
          "At Ranking By SEO, we have a talented team with profound industry expertise. We navigate the Pinterest landscape for your business and understand its nuances to stay ahead of industry trends, algorithm changes, and user behavior.",
      },
      {
        number: "2",
        title: "CUSTOM STRATEGY DEVELOPMENT",
        description:
          "Our team spends time understanding your business operations, features, goals, and target demographics. With this knowledge, we develop tailored strategies that authentically resonate with your brand identity and drive long-term objectives.",
      },
      {
        number: "3",
        title: "MAXIMIZE ENGAGEMENT",
        description:
          "Our commitment is to help you garner attention and maximize engagement on Pinterest through compelling visuals, strategic content scheduling, and detailed keyword optimization so your audience actively promotes your brand.",
      },
      {
        number: "4",
        title: "24/7 SUPPORT",
        description:
          "We deliver constant professional support to clients through our 24/7 customer service—providing prompt assistance for analytics inquiries, campaign adjustments, and ongoing optimization with a responsive, client-centric approach.",
      },
    ],
  },
  awards: {
    heading: "Our Awards and Partnerships",
    intro:
      "Since our inception in 2010, we have never looked back and have grown as a reputation digital marketing company. We have earned a bunch of awards, reviews and recognition as mentioned on this page.",
    badges: [
      { name: "FindBestSEO Top 10", label: "Top 10 SEO Company" },
      { name: "TopSEOs Best in Search", label: "Best in Search" },
      { name: "CrowdReviews Top 3", label: "Top 3 Agency" },
      { name: "SiliconIndia", label: "SiliconIndia Featured" },
      { name: "10SEOs Winner", label: "10SEOs Winner" },
      { name: "Tofler", label: "Tofler Verified" },
      { name: "Google Partner", label: "Google Partner" },
    ],
  },
  testimonials: {
    heading: "What Our Clients Have to Say",
    intro:
      "We value customer feedback as it inspires us to consistently improve the quality of our services. Here is what our happy clients have to say about our Pinterest marketing services:",
    items: [
      {
        id: "pin-suman",
        quote:
          "The Ranking By SEO team did such a wonderful job of managing my brand's social media accounts. They published engaging posts and designed eye-catching graphics that attracted many new followers. Now I have many more follows, likes, and comments, saving me so much time and effort.",
        name: "Suman Mandal",
        company: "Hekabot.com",
        photoSrc: "/images/rbs/Kyle-Nelson.png",
      },
      {
        id: "pin-hoshi",
        quote:
          "Creating different posts for Facebook, Instagram, and Twitter has been a hassle for me. I can't thank Ranking By SEO enough for their exceptional social media marketing services at such affordable prices!",
        name: "Hoshi",
        company: "pilates-education.info",
        photoSrc: "/images/rbs/hanan-nagi-1-1.webp",
      },
    ],
  },
  accordions: [
    {
      id: "pin-process",
      heading: "Our Process After You Choose Our Pinterest Marketing Services",
      intro:
        "A visual-search and catalog optimization workflow designed to turn Pins into evergreen referral traffic and sales.",
      items: [
        {
          id: "pin-step-audit",
          title: "1. Business Account, Domain Claim & Rich Pins Setup",
          paragraphs: [
            "We verify your website domain, enable Product and Article Rich Pins, and optimize your Pinterest profile bio and boards for search discovery.",
          ],
        },
        {
          id: "pin-step-design",
          title: "2. Pin Creative Design & Keyword Mapping",
          paragraphs: [
            "Our designers craft vertical Idea Pins, standard Pins, and shopping carousels paired with high-intent Pinterest keyword research.",
          ],
        },
        {
          id: "pin-step-ads",
          title: "3. Promoted Pins, Catalog Sync & Monthly Analytics",
          paragraphs: [
            "We launch targeted Promoted Pin campaigns, sync your eCommerce catalog, and track outbound clicks, saves, and ROAS.",
          ],
        },
      ],
    },
    {
      id: "pin-benefits",
      heading:
        "Beat Your Competition with Our Premium Pinterest Marketing Solutions",
      intro:
        "Our premium Pinterest marketing services deliver a complete solution for businesses to succeed on the platform. Ranking by SEO ensures your content and strategy are optimized for maximum visibility, engagement, and return on investment.",
      items: [
        {
          id: "pin-good-recognition",
          title: "Good Recognition",
          paragraphs: [
            "Consistent visual branding across boards and Idea Pins makes your brand instantly recognizable in visual feeds.",
          ],
        },
        {
          id: "pin-audience-engagement",
          title: "Better Audience Engagement",
          paragraphs: [
            "High-save, inspiring visual content encourages repins, clicks, and repeat brand discovery.",
          ],
        },
        {
          id: "pin-complements-seo",
          title: "Complements Your SEO Efforts",
          paragraphs: [
            "Keyword-optimized Pins and boards frequently rank in Google Image and organic search results, driving additional traffic.",
          ],
        },
        {
          id: "pin-more-conversions",
          title: "Get More Conversions",
          paragraphs: [
            "Capture high-intent planners and shoppers right as they research what to buy next.",
          ],
        },
        {
          id: "pin-preferred-roi",
          title: "Reach Your Preferred ROI",
          paragraphs: [
            "Lower CPCs and evergreen Pin lifespans deliver compounding returns over time.",
          ],
        },
        {
          id: "pin-brand-credibility",
          title: "Build Brand Credibility",
          paragraphs: [
            "Curated boards and verified merchant badges establish authority in lifestyle, retail, and B2B niches.",
          ],
        },
        {
          id: "pin-ecommerce-integration",
          title: "E-commerce Integration",
          paragraphs: [
            "Sync Shopify, WooCommerce, or Magento product feeds directly for shoppable Product Pins.",
          ],
        },
        {
          id: "pin-visual-storytelling",
          title: "Visually Storytelling",
          paragraphs: [
            "Showcase lookbooks, how-to guides, and product transformations through rich visual formats.",
          ],
        },
        {
          id: "pin-affordable-services",
          title: "Affordable Services",
          paragraphs: [
            "Flexible packages tailored for growing D2C brands, creators, and enterprise retailers.",
          ],
        },
        {
          id: "pin-advanced-analytics",
          title: "Advanced Analytics",
          paragraphs: [
            "Track impressions, outbound clicks, saves, and attributed conversions with transparent reporting.",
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
        id: "pin-cs-1",
        metric: "645%",
        metricLabel: "Website Sales",
        industry: "Printing",
        serviceTag: "SEO & Social",
        logoSrc: "/images/rbs/K12-print-1.png",
        ctaLabel: "See case study",
        href: "/case-studies/printing-seo",
      },
      {
        id: "pin-cs-2",
        metric: "879%",
        metricLabel: "Website Leads",
        industry: "Property",
        serviceTag: "RealEstate SEO",
        logoSrc: "/images/rbs/Foreclosuresdaily-1.png",
        ctaLabel: "See case study",
        href: "/case-studies/real-estate-seo",
      },
      {
        id: "pin-cs-3",
        metric: "569%",
        metricLabel: "Website Sales",
        industry: "Medical & Dental",
        serviceTag: "HealthCare SEO",
        logoSrc: "/images/rbs/ygs-1.png",
        ctaLabel: "See case study",
        href: "/case-studies/healthcare-seo",
      },
    ],
  },
  faq: {
    heading: "Frequently asked questions",
    intro:
      "The following frequently asked questions clarify your doubts about our Pinterest marketing services. We have answered some of the most common questions asked by our clients.",
    items: [
      {
        question: "What are Pinterest marketing services?",
        answer:
          "Pinterest marketing services focus on optimizing your brand presence and visual content on Pinterest—including profile setup, keyword-rich boards, custom Pin design, Rich Pins, and Promoted Pin campaigns—to gain more traffic, higher engagement, and increased conversions.",
      },
      {
        question: "Why should I hire a Pinterest marketing agency?",
        answer:
          "A specialized agency understands Pinterest's visual search algorithm, seasonal planning cycles, and Promoted Pin targeting, helping your brand capture high-intent shoppers faster without trial-and-error.",
      },
      {
        question: "What does your Pinterest marketing company offer?",
        answer:
          "We offer end-to-end Pinterest management: business account optimization, domain verification, Rich Pins setup, custom Pin graphic design, board curation, keyword research, Promoted Pin ads, and monthly analytics.",
      },
      {
        question: "How do you create a Pinterest marketing strategy?",
        answer:
          "We research your target audience's search behavior on Pinterest, analyze competitor boards, map high-volume keywords to themed boards, and schedule visually cohesive Pins alongside targeted ad funnels.",
      },
      {
        question:
          "How will I measure the success of my Pinterest marketing efforts?",
        answer:
          "We track impressions, Pin saves, outbound website clicks, cost per click, and attributed eCommerce sales or leads via Pinterest Tag and Google Analytics.",
      },
      {
        question: "What industries do you work with?",
        answer:
          "We work with eCommerce, fashion, home decor, food & beverage, health & wellness, beauty, weddings, DIY, travel, and B2B SaaS/education brands.",
      },
      {
        question: "How long does it take to see results from Pinterest marketing?",
        answer:
          "Promoted Pin ads drive immediate traffic within days, while organic Pins typically gain compounding search traction over 2 to 4 months.",
      },
      {
        question: "Can you handle my existing Pinterest account?",
        answer:
          "Yes. We audit your current account, clean up underperforming boards, convert or verify Rich Pins, and scale your existing presence seamlessly.",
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
        id: "pin-social-listening",
        title:
          "Social Listening: How to Strengthen Your Marketing and Reputation Strategy",
        date: "September 18, 2026",
        excerpt:
          "Today, customers most often talk about brands by sharing their opinions, preferences, experiences, complaints, etc....",
        imageSrc: "/images/blog/social-listening.svg",
        ctaLabel: "Read More",
        href: "/blog/monitor-brand-in-ai-search",
      },
      {
        id: "pin-social-media-musicians",
        title:
          "Social Media Marketing for Musicians: How to Build a Loyal Fan Base Across Platforms",
        date: "August 12, 2026",
        excerpt:
          "Over the last ten years, the music industry has experienced a major shift in structure....",
        imageSrc: "/images/blog/social-media-musicians.svg",
        ctaLabel: "Read More",
        href: "/blog/query-fan-out-explained",
      },
      {
        id: "pin-social-media-fashion",
        title:
          "Social Media Marketing For Fashion Brands: How to Turn Followers into Loyal Customers",
        date: "August 10, 2026",
        excerpt:
          "Imagine your fashion brand has everything to grow, be it thousands of likes, huge numbers...",
        imageSrc: "/images/blog/social-media-fashion.svg",
        ctaLabel: "Read More",
        href: "/blog/schema-for-ecommerce",
      },
    ],
  },
};
