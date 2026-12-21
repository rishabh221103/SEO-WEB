import type { ServicePageContent } from "@/types";

export const contentWritingService: ServicePageContent = {
  slug: "content-writing",
  canonicalPath: "/services/content-writing",
  metadata: {
    title: "Best Content Writing Services in India | Ranking By SEO",
    description:
      "Elevate search visibility and conversions with SEO content writing services in India—website copywriting, blog posts, product descriptions, whitepapers, and metadata.",
    openGraph: {
      title: "Best Content Writing Services in India | Ranking By SEO",
      description:
        "Keyword-rich, conversion-focused website copy, blogs, technical writing, and editorial proofreading tailored for organic growth.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Best Content Writing Services in India",
      description:
        "SEO-optimized copywriting that drives organic traffic, leads, and sales.",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Digital Marketing Services", href: "/services" },
    { label: "Content Marketing Services", href: "/services/content-marketing" },
    { label: "Content Writing Services" },
  ],
  hero: {
    h1: "Best Content Writing Services in India",
    intro:
      "Ranking By SEO specializes in SEO content writing services that elevate your visibility on search engine result pages. With 16+ years of experience, our writers blend creativity with SEO precision to craft engaging blogs, persuasive web pages, and social copy optimized around target keywords to attract and convert ideal customers.",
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
    heading: "Drive Organic Traffic with Our Content Writing Services in India",
    items: [
      {
        id: "cw-drive-traffic",
        title: "Drive Organic Traffic",
        description:
          "Amplify your SEO impact with keyword-rich content engineered to rank higher on SERPs—bringing steady organic search visitors while earning natural backlinks from authoritative sites.",
        iconName: "Rocket",
      },
      {
        id: "cw-attract-leads",
        title: "Attract Relevant Leads",
        description:
          "Maximize lead generation with copy that speaks directly to your ideal buyers. We research your niche thoroughly to attract qualified visitors with strong conversion potential.",
        iconName: "Target",
      },
      {
        id: "cw-get-more-sales",
        title: "Get More Sales",
        description:
          "Grow revenue with persuasive product descriptions and landing pages that motivate purchase decisions, improve reader engagement, and lift customer retention.",
        iconName: "TrendingUp",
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
    heading: "Features of Content Marketing That Drive Business Growth",
    intro:
      "Quality content writing is a defining factor for search engine success. Here is an overview of the core deliverables included in our writing services:",
    items: [
      {
        id: "cw-website-copywriting",
        title: "Website Copywriting",
        iconName: "Globe",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "Persuasive, conversion-focused copy for homepages, service pages, and about sections—balancing creativity with SEO optimization and consistent brand voice to guide visitors toward action.",
      },
      {
        id: "cw-blog-writing",
        title: "Blog Writing",
        iconName: "FileText",
        imageSrc: "/images/rbs/organic_seo.png",
        description:
          "Educational, well-structured blog posts backed by keyword research, strategic internal linking, and audience-matched tone to answer buyer questions and build consistent organic traffic.",
      },
      {
        id: "cw-article-writing",
        title: "Article Writing",
        iconName: "Award",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "Factual, thoroughly researched long-form articles citing credible sources—written in a clear, authoritative structure that informs readers and establishes subject-matter expertise.",
      },
      {
        id: "cw-social-media-content",
        title: "Social Media Content",
        iconName: "Users",
        imageSrc: "/images/rbs/off_page_seo.png",
        description:
          "Platform-specific captions, posts, reel descriptions, hashtags, and branded messaging crafted with strong CTAs to drive comments, shares, and brand awareness.",
      },
      {
        id: "cw-product-descriptions",
        title: "Product Descriptions",
        iconName: "Layers",
        imageSrc: "/images/rbs/ecommerce_seo.png",
        description:
          "Persuasive eCommerce product descriptions highlighting key features, benefits, specifications, and use cases—optimized with buyer keywords to rank higher and reduce purchase hesitation.",
      },
      {
        id: "cw-email-newsletters",
        title: "Email Newsletters",
        iconName: "MessageSquare",
        imageSrc: "/images/rbs/local_seo.png",
        description:
          "Mobile-friendly email newsletters featuring compelling subject lines, tailored greetings, and clear CTAs that nurture subscribers, share promotions, and guide leads through the funnel.",
      },
      {
        id: "cw-press-releases",
        title: "Press Releases",
        iconName: "Megaphone",
        imageSrc: "/images/rbs/seo_consulting_services.png",
        description:
          "Clear, journalistic announcements for product launches and company milestones following standard press release structure to attract media coverage and industry credibility.",
      },
      {
        id: "cw-whitepapers-case-studies",
        title: "Whitepapers & Case Studies",
        iconName: "BarChart3",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "Research-driven whitepapers and client success case studies supported by charts and real-world outcomes—serving as high-converting lead generation assets.",
      },
      {
        id: "cw-metadata",
        title: "Metadata",
        iconName: "Code2",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "Concise, keyword-aligned meta titles, meta descriptions, and descriptive image alt text designed to clarify page relevance for search engines and lift organic click-through rates.",
      },
    ],
  },
  whyChooseUs: {
    heading: "Why Choose Our Content Writing Agency in India?",
    intro:
      "Ranking By SEO has an experienced team of writers crafting high-performing content across industries—combining research, clarity, and SEO structure to inspire reader engagement:",
    imageSrc: "/images/rbs/mainimage-1.webp",
    imageAlt: "Ranking By SEO content writing team",
    items: [
      {
        number: "1",
        title: "DATA-DRIVEN APPROACH",
        description:
          "Every piece is backed by keyword research and competitor analysis so your pages rank strongly on SERPs and deliver measurable business outcomes.",
      },
      {
        number: "2",
        title: "CONVERSION-FOCUSED CONTENT",
        description:
          "We write copy that guides readers naturally through the buying journey—turning initial interest into inquiries, signups, and sales.",
      },
      {
        number: "3",
        title: "BOOST YOUR TRUST",
        description:
          "Clear, informative writing positions your brand as a credible authority in your niche and earns lasting confidence from prospective buyers.",
      },
      {
        number: "4",
        title: "Amplify Your Brand Image",
        description:
          "Consistent messaging tailored to your brand guidelines strengthens identity and sets your business apart across every digital channel.",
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
      "We value customer feedback as it inspires us to consistently improve the quality of our services. Here is what our happy clients have to say about our content writing services:",
    items: [
      {
        id: "cw-fix-bad-debt",
        quote:
          "Our website wasn't getting enough visitors and feedback showed our content wasn't engaging. Choosing Ranking By SEO's content writing services doubled our user engagement with relevant, compelling articles for our audience.",
        name: "Fix Bad Debt",
        company: "Fix Bad Debt",
        photoSrc: "/images/rbs/Kyle-Nelson.png",
      },
      {
        id: "cw-jaskaran",
        quote:
          "Thanks to Ranking By SEO's content writing team, our website saw a significant boost in organic traffic. Their copy built trust and credibility with our audience, attracting more qualified leads and increasing sales.",
        name: "Jaskaran",
        company: "Spiffyclean.com.au",
        photoSrc: "/images/rbs/2-2-1.webp",
      },
    ],
  },
  accordions: [
    {
      id: "cw-smart-features",
      heading: "Smart Features of Our Content Writing Services",
      intro:
        "Ranking by SEO combines creative storytelling with technical precision to produce content that stands out. Here is an overview of the smart features included in our writing solutions:",
      items: [
        {
          id: "cw-seo-copywriting",
          title: "1. SEO-Optimized Copywriting",
          paragraphs: [
            "We balance engaging copy with search engine best practices—structuring compelling headings, clear CTAs, researched keywords, and optimized metadata for blogs, service pages, and landing pages.",
            "Every page is written to speak naturally to human readers while remaining easy for search engines to crawl and rank.",
          ],
        },
        {
          id: "cw-technical-writing",
          title: "2. Technical Content Writing",
          paragraphs: [
            "Complex topics in software, cybersecurity, and engineering require both accuracy and clarity. Our researchers and technical writers translate intricate subjects into digestible, credible content for both technical and non-technical audiences.",
          ],
        },
        {
          id: "cw-copy-editing",
          title: "3. Copy Editing & Proofreading",
          paragraphs: [
            "Our editors polish every draft for grammar, spelling, sentence flow, clarity, and brand voice consistency—while verifying keyword placement and readability so every page performs strongly on SERPs.",
          ],
        },
        {
          id: "cw-interactive-content",
          title: "4. Interactive Content Creation",
          paragraphs: [
            "We elevate static text with quizzes, polls, clickable infographics, and mobile-friendly interactive blog formats that encourage participation, increase time on page, and improve conversions.",
          ],
        },
        {
          id: "cw-localization",
          title: "5. Localization Services",
          paragraphs: [
            "We adapt messaging to match the cultural nuances, tone, and expectations of each target region—helping brands enter new markets with content that feels genuinely local.",
          ],
        },
        {
          id: "cw-multimedia-integration",
          title: "6. Multimedia Content Integration",
          paragraphs: [
            "Blending text with fast-loading visuals, explainer videos, infographics, and audio snippets turns static pages into engaging experiences that improve retention and shareability.",
          ],
        },
      ],
    },
    {
      id: "cw-process",
      heading: "Our Process After You Choose Our Content Writing Services",
      intro:
        "We follow a structured, transparent writing workflow to deliver research-backed content that ranks, engages, and converts:",
      items: [
        {
          id: "cw-proc-market-research",
          title: "1. Comprehensive Market Research",
          paragraphs: [
            "Our writers study your niche, audience pain points, industry trends, and competitor content gaps to build a data-backed foundation for persuasive messaging.",
          ],
        },
        {
          id: "cw-proc-keyword-research",
          title: "2. Keyword Research",
          paragraphs: [
            "Using advanced keyword tools, we uncover high-converting, intent-based head terms, long-tail queries, and semantic phrases your ideal audience actively searches.",
          ],
        },
        {
          id: "cw-proc-idea-generation",
          title: "3. Content Idea Generation",
          paragraphs: [
            "We translate keyword and audience insights into original, search-intent-backed topic ideas and creative angles that solve recurring customer problems.",
          ],
        },
        {
          id: "cw-proc-content-calendar",
          title: "4. Content Calendar",
          paragraphs: [
            "We map topics, formats, seasonal campaigns, and deadlines into a predictable publishing calendar that keeps your SEO and content marketing steady.",
          ],
        },
        {
          id: "cw-proc-seo-creation",
          title: "5. SEO Content Creation",
          paragraphs: [
            "Our writers craft value-driven copy structured with engaging headlines, subheadings, meta tags, and internal links—staying true to your brand voice and user intent.",
          ],
        },
        {
          id: "cw-proc-multimedia",
          title: "6. Multimedia Integration",
          paragraphs: [
            "We pair written copy with infographics and visual illustrations that simplify complex concepts, improve accessibility, and lift reader engagement.",
          ],
        },
        {
          id: "cw-proc-proofreading",
          title: "7. Proofreading",
          paragraphs: [
            "Every draft passes thorough editorial review for grammar, factual accuracy, logical flow, brand consistency, and keyword placement before publishing.",
          ],
        },
        {
          id: "cw-proc-publishing",
          title: "8. Content Publishing",
          paragraphs: [
            "We handle CMS uploads, formatting, image optimization, internal linking, metadata setup, and mobile responsiveness checks across devices.",
          ],
        },
        {
          id: "cw-proc-performance-tracking",
          title: "9. Performance Tracking",
          paragraphs: [
            "We monitor organic traffic, bounce rates, engagement, and keyword rankings in SERPs—making tactical content refinements based on live analytics.",
          ],
        },
        {
          id: "cw-proc-reporting",
          title: "10. Reporting",
          paragraphs: [
            "Clear, jargon-free content reports highlight organic traffic growth, keyword gains, and conversion outcomes so you can guide future SEO investments with confidence.",
          ],
        },
      ],
    },
    {
      id: "cw-maximize-engagement",
      heading:
        "Maximize Audience Engagement with Professional Content Writing Services",
      intro:
        "Ranking By SEO develops original content ideas that move the needle for your business—creating quality copy that inspires customers to choose your brand. Here are the key benefits you gain:",
      columns: 2,
      items: [
        {
          id: "cw-ben-attract-customers",
          title: "Attract Potential Customers",
          paragraphs: [
            "Informative, value-packed content speaks directly to your target audience—sparking reader interest, strengthening brand visibility, and driving qualified organic traffic.",
          ],
        },
        {
          id: "cw-ben-high-quality",
          title: "High-Quality Content",
          paragraphs: [
            "Every piece is written accurately to fit your business goals and brand values—communicating your message clearly and building long-term customer relationships.",
          ],
        },
        {
          id: "cw-ben-serp-position",
          title: "Improve SERP Position",
          paragraphs: [
            "We apply SEO best practices—natural keyword placement, optimized meta descriptions, and strong readability—to help your pages climb search engine results.",
          ],
        },
        {
          id: "cw-ben-consistent-brand",
          title: "Ensure a Consistent Brand Image",
          paragraphs: [
            "Website pages, blog posts, and social media copy share a unified brand voice—reinforcing market identity, recognition, and customer loyalty.",
          ],
        },
        {
          id: "cw-ben-right-audience",
          title: "Targeting the Right Audience",
          paragraphs: [
            "Our SEO copywriting addresses your ideal customers' real pain points and questions, delivering practical solutions through relevant, helpful content.",
          ],
        },
        {
          id: "cw-ben-focus-results",
          title: "Focus on Results",
          paragraphs: [
            "Every article and landing page is built for measurable ROI—attracting targeted visitors, lifting conversion opportunities, and supporting sustainable revenue growth.",
          ],
        },
        {
          id: "cw-ben-more-conversions",
          title: "Get More Conversions",
          paragraphs: [
            "Persuasive copy paired with clear CTAs motivates readers to take the next step—whether making a purchase, booking a demo, or subscribing to your newsletter.",
          ],
        },
        {
          id: "cw-ben-versatility",
          title: "Content Versatility",
          paragraphs: [
            "From blog posts and website copywriting to social media content and eCommerce product descriptions, our diverse content formats strengthen your presence everywhere.",
          ],
        },
        {
          id: "cw-ben-affordable",
          title: "Affordable Services",
          paragraphs: [
            "We offer competitively priced, scalable content writing packages in India so businesses of all sizes can invest in quality content with strong value.",
          ],
        },
        {
          id: "cw-ben-performance-report",
          title: "Performance Report",
          paragraphs: [
            "Detailed content performance reports track traffic, engagement, and conversion impact alongside practical suggestions for ongoing optimization.",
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
        id: "cw-cs-1",
        metric: "645%",
        metricLabel: "Website Sales",
        industry: "Printing",
        serviceTag: "SEO",
        logoSrc: "/images/rbs/k12-print.png",
        ctaLabel: "See case study",
        href: "/case-studies/printing-seo",
      },
      {
        id: "cw-cs-2",
        metric: "879%",
        metricLabel: "Website Leads",
        industry: "Property",
        serviceTag: "RealEstate SEO",
        logoSrc: "/images/rbs/Foreclosuresdaily-1.png",
        ctaLabel: "See case study",
        href: "/case-studies/real-estate-seo",
      },
      {
        id: "cw-cs-3",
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
      "Have questions about SEO copywriting, turnaround times, or industry expertise? Here are answers to the most common questions about our content writing services:",
    items: [
      {
        question: "What are content writing services?",
        answer:
          "Content writing services create purposeful written copy—such as blog posts and website pages—to attract potential customers from search engines, build brand awareness, and drive conversions.",
      },
      {
        question: "Why should I invest in SEO content writing services?",
        answer:
          "SEO content attracts high-intent organic traffic to your website, strengthens overall search performance, builds brand awareness, and increases conversion opportunities.",
      },
      {
        question: "What types of content do you create?",
        answer:
          "We create blog posts, website copy, social media content, eCommerce product descriptions, product reviews, press releases, whitepapers, case studies, and email newsletters.",
      },
      {
        question: "What is your quality assurance process for the content?",
        answer:
          "Every piece begins with thorough research before drafting, followed by multi-stage editing and proofreading for grammar, factual accuracy, brand consistency, and SEO readiness.",
      },
      {
        question: "Do you write content for all industries?",
        answer:
          "Yes. Our writers cover technology, healthcare, finance, real estate, eCommerce, B2B services, and many other verticals tailored to your market.",
      },
      {
        question: "How do you determine the price for content writing services?",
        answer:
          "Pricing depends on content format, word count, topic complexity, and turnaround time. We offer flexible monthly plans as well as custom project quotes.",
      },
      {
        question: "Will my content be optimized for SEO?",
        answer:
          "Yes. Every piece is optimized for search engines with researched keywords, clean formatting, and meta descriptions aligned with current SEO best practices.",
      },
      {
        question: "How much does it take to complete a piece of content?",
        answer:
          "Delivery timelines vary by project based on topic depth, research requirements, and word count—with clear milestones shared upfront.",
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
        id: "cw-blog-1",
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
        id: "cw-blog-2",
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
        id: "cw-blog-3",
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
