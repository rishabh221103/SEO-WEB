import type { ServicePageContent } from "@/types";

export const reputationManagementService: ServicePageContent = {
  slug: "reputation-management",
  canonicalPath: "/services/reputation-management",
  metadata: {
    title:
      "Premium Online Reputation Management Services | Ranking By SEO",
    description:
      "Protect and strengthen your brand image with comprehensive online reputation management (ORM) services—review management, SERP monitoring, crisis response, and positive content promotion.",
    openGraph: {
      title:
        "Premium Online Reputation Management Services | Ranking By SEO",
      description:
        "Build brand trust, manage reviews, and control search engine perception with tailored ORM campaigns.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Premium Online Reputation Management Services",
      description:
        "Strategic ORM solutions for brand trust, review growth, and search credibility.",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Digital Marketing Services", href: "/services" },
    { label: "Reputation Management Services" },
  ],
  hero: {
    h1: "Premium Online Reputation Management Services That Boost Your Credibility",
    intro:
      "Ranking By SEO delivers comprehensive online reputation management (ORM) services in India to strengthen your brand image. Our tailored ORM strategies build positive brand perception, monitor reviews and search results, and minimize the impact of negative content so your credibility stands strong.",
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
    heading: "Professional Online Reputation Management Agency",
    items: [
      {
        id: "orm-enhance-trust",
        title: "Enhance Brand Trust",
        description:
          "We actively manage your search and social presence to build lasting brand confidence. Transparent communication and prompt responses show customers your business is reliable and trustworthy.",
        iconName: "ShieldCheck",
      },
      {
        id: "orm-drive-sales",
        title: "Drive More Sales",
        description:
          "A strong online reputation directly shapes buying decisions. By cultivating authentic positive reviews and clean search results, we help turn prospects into paying customers.",
        iconName: "TrendingUp",
      },
      {
        id: "orm-custom-solutions",
        title: "Custom Solutions",
        description:
          "Every brand faces unique reputation challenges. We design bespoke ORM roadmaps aligned with your goals so your brand is represented accurately across search engines, review sites, and social channels.",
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
    heading: "What Features Should Be Included in Reputation Management Services?",
    intro:
      "Your brand's online reputation directly influences market success. A dedicated ORM agency combines proactive monitoring, review growth, and positive content promotion to establish lasting credibility:",
    items: [
      {
        id: "orm-social-monitoring",
        title: "Social Media Monitoring",
        iconName: "Users",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "We track brand mentions, customer feedback, and public conversations across Facebook, Instagram, X, and LinkedIn so your team can spot potential issues early, respond thoughtfully, and maintain a welcoming brand image.",
      },
      {
        id: "orm-review-management",
        title: "Review Management",
        iconName: "Star",
        imageSrc: "/images/rbs/off_page_seo.png",
        description:
          "We monitor and respond to customer reviews across Google, Trustpilot, Yelp, and niche directories—amplifying positive feedback, addressing criticism constructively, and encouraging satisfied clients to share their experiences.",
      },
      {
        id: "orm-serp-monitoring",
        title: "Search Engine Result Monitoring",
        iconName: "Search",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "We track how your brand appears across branded search queries on Google, identifying negative or outdated pages early and strengthening positive owned and earned assets so favorable results lead page one.",
      },
      {
        id: "orm-content-development",
        title: "Content Development & Promotion",
        iconName: "FileText",
        imageSrc: "/images/rbs/organic_seo.png",
        description:
          "Publishing and promoting authoritative articles, blog posts, press stories, and videos highlights your strengths while pushing unhelpful search results lower—boosting both SEO visibility and brand trust.",
      },
      {
        id: "orm-crisis-management",
        title: "Crisis Management",
        iconName: "ShieldCheck",
        imageSrc: "/images/rbs/ecommerce_seo.png",
        description:
          "When unexpected negative publicity arises, we execute rapid-response communication plans and stakeholder outreach to contain reputational risk and prevent minor incidents from escalating.",
      },
      {
        id: "orm-sentiment-analysis",
        title: "Brand Mentions and Sentiment Analysis",
        iconName: "BarChart3",
        imageSrc: "/images/rbs/local_seo.png",
        description:
          "We monitor mentions across news sites, blogs, forums, and social networks, classifying sentiment as positive, neutral, or negative to uncover customer attitudes and guide smarter brand engagement.",
      },
      {
        id: "orm-profile-improvement",
        title: "Online Profile Improvement",
        iconName: "Globe",
        imageSrc: "/images/rbs/seo_consulting_services.png",
        description:
          "We audit and optimize your profiles across social channels, business directories, and review platforms with consistent branding, accurate descriptions, and crisp visuals that improve search visibility.",
      },
      {
        id: "orm-competitor-analysis",
        title: "Competitor Analysis",
        iconName: "Target",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "We benchmark competitor review ratings, content strategies, and brand perception to uncover gaps and opportunities—helping craft custom ORM tactics that position your brand ahead.",
      },
      {
        id: "orm-legal-compliance",
        title: "Legal & Compliance Consideration",
        iconName: "Award",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "Our team follows advertising, privacy, and platform guidelines when handling sensitive feedback or potentially defamatory content—helping protect your organization from compliance or legal exposure.",
      },
      {
        id: "orm-employee-training",
        title: "Employee Training",
        iconName: "MessageSquare",
        imageSrc: "/images/rbs/off_page_seo.png",
        description:
          "We equip customer-facing teams with practical communication guidelines, social media etiquette, and escalation playbooks so every interaction reinforces a positive brand image.",
      },
      {
        id: "orm-proactive-outreach",
        title: "Proactive Outreach Engagement",
        iconName: "Megaphone",
        imageSrc: "/images/rbs/organic_seo.png",
        description:
          "By actively engaging customers, partners, and industry stakeholders, we resolve concerns before they escalate and encourage authentic word-of-mouth advocacy.",
      },
      {
        id: "orm-custom-reports",
        title: "Custom Reports",
        iconName: "Layers",
        imageSrc: "/images/rbs/ecommerce_seo.png",
        description:
          "Receive clear, regular reports covering sentiment trends, review ratings, SERP movement, and campaign KPIs—empowering data-backed decisions for ongoing reputation growth.",
      },
    ],
  },
  whyChooseUs: {
    heading: "Why Choose Our Online Reputation Management Services?",
    intro:
      "Ranking By SEO brings over a decade of ORM expertise to help your brand build a resilient, positive online reputation that delivers lasting commercial results.",
    imageSrc: "/images/rbs/mainimage-1.webp",
    imageAlt: "Ranking By SEO online reputation management team",
    items: [
      {
        number: "1",
        title: "ORM EXPERTISE",
        description:
          "With years of hands-on reputation management experience, our specialists navigate complex digital perception challenges with proven, compliant strategies.",
      },
      {
        number: "2",
        title: "CUSTOM STRATEGY",
        description:
          "We assess your current brand sentiment, audience expectations, and industry dynamics to build a tailored ORM roadmap aligned with your exact goals.",
      },
      {
        number: "3",
        title: "POSITIVE BRAND POSITIONING",
        description:
          "We create and promote authoritative, positive brand assets so prospective customers see your business in the strongest possible light across search and social.",
      },
      {
        number: "4",
        title: "PROFESSIONAL SUPPORT",
        description:
          "Our dedicated ORM consultants provide transparent communication and responsive guidance at every stage of your campaign.",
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
      "We value customer feedback as it inspires us to consistently improve the quality of our services. Here is what our happy clients have to say about our reputation management services:",
    items: [
      {
        id: "orm-nathan-carr",
        quote:
          "Most companies wanted several thousand dollars up front with no flexibility. RBS Reputation Management offered transparent monthly plans and reasonable pricing—and Lalit Sharma and his team delivered real, measurable results.",
        name: "Nathan Carr",
        company: "Nathan Carr",
        photoSrc: "/images/rbs/Kyle-Nelson.png",
      },
      {
        id: "orm-eileen-sylvia",
        quote:
          "I would highly recommend RBS Reputation Management to anyone looking to push down negative search results and strengthen their brand online. The team delivered positive results reliably and at a fair price.",
        name: "Eileen Sylvia",
        company: "Eileen",
        photoSrc: "/images/rbs/2-2-1.webp",
      },
    ],
  },
  accordions: [
    {
      id: "orm-process",
      heading:
        "Our Process After You Choose Our Online Reputation Management Services",
      intro:
        "Ranking By SEO follows a structured ORM framework that addresses search results, customer reviews, social sentiment, and proactive brand storytelling:",
      items: [
        {
          id: "orm-proc-market-research",
          title: "1. Market Research",
          paragraphs: [
            "We start by auditing your current brand perception, competitor reputation, and audience sentiment to identify reputational risks and high-impact opportunities.",
            "These insights form the foundation of a tailored ORM strategy aligned with your audience.",
          ],
        },
        {
          id: "orm-proc-strategy-dev",
          title: "2. Strategy Development",
          paragraphs: [
            "Using our research findings, we map out mention monitoring, review generation workflows, and positive content initiatives—keeping the plan agile as brand dynamics evolve.",
          ],
        },
        {
          id: "orm-proc-serp-monitoring",
          title: "3. SERP Monitoring",
          paragraphs: [
            "We track branded search engine results continuously to spot harmful links early and promote authoritative, positive content to the top of page one.",
          ],
        },
        {
          id: "orm-proc-reviews-ratings",
          title: "4. Online Reviews & Ratings Management",
          paragraphs: [
            "We monitor reviews across Google, Trustpilot, Yelp, and industry portals, encourage authentic customer feedback, and craft timely, professional responses to both praise and criticism.",
          ],
        },
        {
          id: "orm-proc-social-management",
          title: "5. Social Media Management",
          paragraphs: [
            "Our team manages brand messaging and audience engagement across Facebook, Instagram, X, and LinkedIn—responding promptly to comments and tracking sentiment trends.",
          ],
        },
        {
          id: "orm-proc-brand-mentions",
          title: "6. Brand Mentions & Sentiment Analysis",
          paragraphs: [
            "We monitor discussions across blogs, news outlets, forums, and review boards, analyzing sentiment shifts so your brand can respond proactively and amplify positive stories.",
          ],
        },
        {
          id: "orm-proc-employee-training",
          title: "7. Employee Training",
          paragraphs: [
            "We train internal teams on ORM best practices, social media etiquette, and customer care standards so every touchpoint strengthens brand trust.",
          ],
        },
        {
          id: "orm-proc-proactive-crisis",
          title: "8. Proactive ORM & Crisis Management",
          paragraphs: [
            "We build crisis-response playbooks and monitor sentiment continuously so potential issues are contained swiftly before they escalate into broader reputational damage.",
          ],
        },
        {
          id: "orm-proc-comprehensive-reports",
          title: "9. Comprehensive Reports",
          paragraphs: [
            "You receive transparent reports detailing review growth, engagement metrics, SERP improvements, and sentiment trends to guide future ORM decisions.",
          ],
        },
      ],
    },
    {
      id: "orm-robust-presence",
      heading:
        "Build a Robust Online Presence with Our Online Reputation Management Services",
      intro:
        "At Ranking By SEO, we specialize in online reputation repair and management services that strengthen brand authority. Here is a look at the key benefits you gain:",
      columns: 2,
      items: [
        {
          id: "orm-benefit-build-trust",
          title: "Build Trust",
          paragraphs: [
            "We monitor brand sentiment closely and address potential risks early—fostering lasting credibility so prospects feel confident choosing your business over competitors.",
          ],
        },
        {
          id: "orm-benefit-customer-perception",
          title: "Improve Customer Perception",
          paragraphs: [
            "By promoting positive stories and responding constructively to feedback, we shape a favorable, authentic brand image that attracts and retains customers.",
          ],
        },
        {
          id: "orm-benefit-clv",
          title: "Customer Lifetime Value Optimization",
          paragraphs: [
            "We focus on optimizing customer lifetime value (CLV) by ensuring positive brand experiences at every touchpoint—encouraging repeat business and long-term customer loyalty.",
          ],
        },
        {
          id: "orm-benefit-relevant-leads",
          title: "Drive Relevant Leads",
          paragraphs: [
            "Our ORM strategies attract qualified prospects who align with your brand values. When buyers see a strong, trustworthy reputation, they are far more likely to reach out and convert.",
          ],
        },
        {
          id: "orm-benefit-boost-conversions",
          title: "Boost Conversions",
          paragraphs: [
            "A credible online reputation directly lifts conversion rates. By showcasing authentic positive customer experiences, we build buyer confidence and drive higher engagement.",
          ],
        },
        {
          id: "orm-benefit-social-proof",
          title: "Leverage Social Proof",
          paragraphs: [
            "We amplify verified customer reviews and positive stories to craft a compelling brand narrative—giving prospective buyers the social proof they need to trust your business.",
          ],
        },
        {
          id: "orm-benefit-risk-management",
          title: "Effective Risk Management",
          paragraphs: [
            "We spot emerging reputational risks early before they escalate, implementing thoughtful response strategies that minimize negative impact and protect your brand image.",
          ],
        },
        {
          id: "orm-benefit-marketing-results",
          title: "Improve Your Marketing Results",
          paragraphs: [
            "A positive brand reputation amplifies every promotional channel. Customers respond more favorably to ads, content, and outreach when they trust the brand behind them.",
          ],
        },
        {
          id: "orm-benefit-affordable-plans",
          title: "Affordable Plans",
          paragraphs: [
            "Our flexible ORM packages scale for businesses of all sizes, letting you choose the exact level of reputation protection you need without overextending your budget.",
          ],
        },
        {
          id: "orm-benefit-performance-reports",
          title: "Performance Reports",
          paragraphs: [
            "Clear ORM performance reports track brand sentiment, review trends, and social engagement—helping you evaluate campaign impact and plan next steps with confidence.",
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
        id: "orm-cs-1",
        metric: "340%",
        metricLabel: "Increase in Conversions",
        industry: "Insurance",
        serviceTag: "ORM & Brand Trust",
        logoSrc: "/images/rbs/icici-lombard-logo.png",
        ctaLabel: "See case study",
        href: "/case-studies/swiftshield-insurance-ppc",
      },
      {
        id: "orm-cs-2",
        metric: "460%",
        metricLabel: "Increase in Organic Traffic",
        industry: "EdTech",
        serviceTag: "ORM & SEO",
        logoSrc: "/images/rbs/physics-wallah.png",
        ctaLabel: "See case study",
        href: "/case-studies/eduspire-academy-ppc",
      },
      {
        id: "orm-cs-3",
        metric: "879%",
        metricLabel: "Website Leads",
        industry: "Property",
        serviceTag: "SEO & Reputation",
        logoSrc: "/images/rbs/Foreclosuresdaily-1.png",
        ctaLabel: "See case study",
        href: "/case-studies/real-estate-seo",
      },
    ],
  },
  faq: {
    heading: "Frequently asked questions",
    intro:
      "Have questions about how online reputation management works or how quickly you can improve brand perception? Here are answers to common ORM questions:",
    items: [
      {
        question: "What are online reputation management services?",
        answer:
          "Online reputation management (ORM) protects and strengthens your brand's digital presence through review management, social media monitoring, and search engine result tracking to build positive public perception.",
      },
      {
        question: "Why is online reputation management important?",
        answer:
          "ORM directly influences customer trust and buying decisions. A strong positive reputation attracts buyers, strengthens loyalty, and lifts sales, whereas unaddressed negative perception can deter prospects.",
      },
      {
        question: "How does your Online Reputation Management Company work?",
        answer:
          "Ranking By SEO begins with market and sentiment research to build a custom ORM roadmap. We monitor brand mentions, manage customer reviews, and run proactive outreach to expand positive visibility.",
      },
      {
        question:
          "How long does it take to see results from online reputation management services?",
        answer:
          "Timelines vary based on your current brand reputation, competitive landscape, and chosen ORM tactics. Review management improvements appear quickly, while search result shifts build steadily over several months.",
      },
      {
        question: "Can Ranking By SEO help with negative reviews & comments?",
        answer:
          "Yes. We respond to negative reviews and comments promptly and professionally to resolve customer concerns while deploying strategies that reduce the visibility and impact of negative feedback.",
      },
      {
        question:
          "Is online reputation management a one-time service or an ongoing process?",
        answer:
          "ORM is primarily an ongoing process. Continuous brand monitoring, timely engagement, and consistent review management are essential to preserve a strong reputation over time.",
      },
      {
        question:
          "How do you measure the success of your reputation management services?",
        answer:
          "We measure ORM performance using brand sentiment analysis, review volume and ratings, social engagement, and branded SERP rankings—summarized in regular performance reports.",
      },
      {
        question:
          "What makes your online reputation management services different?",
        answer:
          "Our ORM campaigns stand out through tailored strategies, proactive trust-building, and transparent communication—driving steady, sustainable improvements for your brand.",
      },
      {
        question: "How do you handle negative reviews?",
        answer:
          "We acknowledge negative feedback promptly and reply professionally to resolve customer concerns, encouraging constructive dialogue that turns difficult experiences into positive outcomes.",
      },
      {
        question: "What if my business has a history of negative reviews?",
        answer:
          "We build a structured recovery plan that addresses existing feedback, improves customer satisfaction workflows to generate fresh positive reviews, and mitigates the impact of older negative content.",
      },
      {
        question: "How do you encourage positive reviews from customers?",
        answer:
          "We set up simple post-purchase follow-up workflows and direct review links so satisfied customers can share authentic feedback effortlessly across key review platforms.",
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
        id: "orm-blog-1",
        title:
          "Online Reputation Management for Hotels: A Complete Guide to Building Guest Trust",
        date: "July 6, 2026",
        excerpt:
          "In today's highly competitive digital scenario, modern travellers are more likely to check a hotel's...",
        imageSrc: "/images/blog/orm-hotels.svg",
        ctaLabel: "Read More",
        href: "/blog/monitor-brand-in-ai-search",
      },
      {
        id: "orm-blog-2",
        title: "ORM for Politicians: How to Build Public Trust Online",
        date: "June 24, 2026",
        excerpt:
          "Today, any politician's reputation is either formed or spoiled online, even before voters reach the...",
        imageSrc: "/images/blog/orm-politicians.svg",
        ctaLabel: "Read More",
        href: "/blog/query-fan-out-explained",
      },
      {
        id: "orm-blog-3",
        title: "How to Get More Google Reviews for Your Business?",
        date: "September 3, 2025",
        excerpt:
          "In today's digital space, the online reputation of your website matters a lot to make...",
        imageSrc: "/images/blog/google-reviews.svg",
        ctaLabel: "Read More",
        href: "/blog/schema-for-ecommerce",
      },
    ],
  },
};
