import type { ServicePageContent } from "@/types";

export const seoResellerService: ServicePageContent = {
  slug: "seo-reseller",
  canonicalPath: "/services/seo-reseller",
  metadata: {
    title:
      "White Label SEO Reseller Services & Agency Program | Ranking By SEO",
    description:
      "Scale your agency revenue with 100% white-label SEO reseller services—covering audits, keyword strategy, on-page SEO, technical fixes, link building, and client-ready reporting.",
    openGraph: {
      title:
        "White Label SEO Reseller Services & Agency Program | Ranking By SEO",
      description:
        "Partner with Ranking By SEO for NDA-protected, scalable white-label SEO execution under your own agency brand.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "White Label SEO Reseller Services & Agency Program",
      description:
        "Full-service white-label SEO fulfillment for agencies and consultants.",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Digital Marketing Services", href: "/services" },
    { label: "SEO Reseller Services" },
  ],
  hero: {
    h1: "Become Our Partner for Premium White Label SEO Reseller Program",
    intro:
      "Ranking By SEO provides 100% white-label SEO reseller services to help agencies expand their offerings without hiring in-house teams. We manage strategy, technical execution, content, and link building behind the scenes so you can deliver higher rankings and organic growth under your own brand.",
    primaryCta: { label: "See Case Studies", href: "/case-studies" },
    secondaryCta: { label: "See Packages", href: "/packages/seo" },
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
    heading: "Who Can Benefit from Our SEO Reseller Services",
    items: [
      {
        id: "reseller-web-dev",
        title: "Web Development Agencies",
        description:
          "Web development firms can bundle full-service SEO with website launches and retainers—increasing client retention while building predictable recurring revenue.",
        iconName: "Code2",
      },
      {
        id: "reseller-marketing-agencies",
        title: "Marketing Agencies",
        description:
          "Marketing and creative agencies can expand into technical SEO, content, and link building without extra headcount—staying focused on core client relationships.",
        iconName: "Briefcase",
      },
      {
        id: "reseller-business-consultants",
        title: "Business Consultants",
        description:
          "Independent consultants can add measurable organic search growth to their advisory engagements—helping clients win stronger visibility across search results.",
        iconName: "Users",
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
    heading:
      "What Features Should Be Included in Effective SEO Reseller Services?",
    intro:
      "Effective SEO reseller solutions let your agency manage client strategy and communication while we handle end-to-end SEO execution behind the scenes:",
    items: [
      {
        id: "reseller-keyword-strategy",
        title: "Keyword Research & Strategy",
        iconName: "Search",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "We evaluate search intent, search volume, and keyword difficulty to select commercial and informational terms that align with each client's audience and adapt with algorithm updates.",
      },
      {
        id: "reseller-on-page",
        title: "On-Page SEO",
        iconName: "FileText",
        imageSrc: "/images/rbs/organic_seo.png",
        description:
          "We optimize title tags, meta descriptions, heading hierarchy, internal links, and page relevance across priority URLs so client websites meet search engine quality standards.",
      },
      {
        id: "reseller-technical-seo",
        title: "Technical SEO",
        iconName: "Code2",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "From XML sitemaps and broken link fixes to Core Web Vitals, schema markup, duplicate content cleanup, and indexing checks, we keep client sites technically sound.",
      },
      {
        id: "reseller-off-page",
        title: "Off-Page SEO & Backlinks",
        iconName: "Globe",
        imageSrc: "/images/rbs/off_page_seo.png",
        description:
          "We build domain authority through white-hat editorial backlinks, guest contributions, and brand outreach—driving referral traffic and stronger ranking stability.",
      },
      {
        id: "reseller-local-seo",
        title: "Local SEO",
        iconName: "Target",
        imageSrc: "/images/rbs/local_seo.png",
        description:
          "For location-based client businesses, we optimize Google Business Profiles, standardize NAP citations across directories, and target geo-modified keywords for Local Pack visibility.",
      },
      {
        id: "reseller-seo-audits",
        title: "SEO Audits",
        iconName: "ShieldCheck",
        imageSrc: "/images/rbs/seo_consulting_services.png",
        description:
          "Comprehensive site audits uncover crawl errors, speed bottlenecks, broken links, and toxic backlinks before they hurt rankings—packaged into clear, actionable client reports.",
      },
      {
        id: "reseller-content-creation",
        title: "Content Creation & Optimization",
        iconName: "Layers",
        imageSrc: "/images/rbs/ecommerce_seo.png",
        description:
          "Our SEO writers craft readable, keyword-aligned service pages and blog articles with internal linking and multimedia support to engage visitors and rank on SERPs.",
      },
      {
        id: "reseller-cro",
        title: "Conversion Rate Optimization (CRO)",
        iconName: "TrendingUp",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "Through UX refinements, CTA testing, trust signals, and funnel friction reduction, we help turn increased organic traffic into more qualified client leads and sales.",
      },
      {
        id: "reseller-reports-analytics",
        title: "SEO Reports & Analytics",
        iconName: "BarChart3",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "White-label reports powered by Google Analytics and Search Console track organic traffic, keyword positions, backlink growth, and ROI so your agency can showcase clear wins.",
      },
    ],
  },
  whyChooseUs: {
    heading: "Why Choose Our SEO Reseller Company?",
    intro:
      "Ranking By SEO delivers dependable white-label SEO fulfillment for agencies—enabling you to scale client accounts while we manage optimization execution:",
    imageSrc: "/images/rbs/mainimage-1.webp",
    imageAlt: "Ranking By SEO white label reseller team",
    items: [
      {
        number: "1",
        title: "WHITE LABEL SERVICES",
        description:
          "Everything from keyword research and content creation to link building and reporting is delivered 100% white-labeled under your agency brand.",
      },
      {
        number: "2",
        title: "INDUSTRY EXPERIENCE",
        description:
          "Our seasoned SEO specialists stay current on search algorithm shifts and industry best practices to deliver consistent organic growth for your clients.",
      },
      {
        number: "3",
        title: "SCALABILITY",
        description:
          "Whether onboarding one local business or dozens of enterprise accounts, our streamlined workflows scale smoothly to match your agency's demand.",
      },
      {
        number: "4",
        title: "PROFESSIONAL SUPPORT",
        description:
          "Dedicated partner support provides quick answers, strategy insights, and presentation guidance whenever you pitch or review campaigns with clients.",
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
      "We value customer feedback as it inspires us to consistently improve the quality of our services. Here is what our happy partners have to say about our SEO reseller services:",
    items: [
      {
        id: "reseller-sam-mehdi",
        quote:
          "Partnering with RankingBySEO's reseller team transformed our organic visibility. Within six months, organic traffic climbed substantially and 14 target keywords reached page one.",
        name: "Sam Mehdi",
        company: "Cos Freight",
        photoSrc: "/images/rbs/2-2-1.webp",
      },
      {
        id: "reseller-kyle-nelson",
        quote:
          "What sets RankingBySEO apart is that their team improved both search rankings and on-site user experience—cutting bounce rates by 40% while nearly doubling conversion rates.",
        name: "Kyle Nelson",
        company: "Results Imagery",
        photoSrc: "/images/rbs/Kyle-Nelson.png",
      },
    ],
  },
  accordions: [
    {
      id: "reseller-smart-features",
      heading: "Smart Features of Our SEO Reseller Services",
      intro:
        "Ranking By SEO pairs white-label operational rigor with agency-friendly protections so you can scale client SEO with total confidence:",
      items: [
        {
          id: "reseller-seo-proposals",
          title: "1. SEO Proposals",
          paragraphs: [
            "We prepare client-ready SEO proposals analyzing each prospect's current site visibility, competitive landscape, recommended roadmap (on-page, content, link building, local SEO), timelines, and KPIs.",
            "Your agency can present polished, transparent proposals that build immediate client trust.",
          ],
        },
        {
          id: "reseller-dedicated-support",
          title: "2. Dedicated Support",
          paragraphs: [
            "Every agency partner gets a dedicated account manager as a single point of contact—providing timely project updates, strategic recommendations, and responsive support so you can focus on client relationships.",
          ],
        },
        {
          id: "reseller-nda",
          title: "3. NDA",
          paragraphs: [
            "We sign strict Non-Disclosure Agreements (NDAs) to protect your agency's proprietary information and client relationships—operating discreetly behind the scenes at all times.",
          ],
        },
        {
          id: "reseller-ownership-privacy",
          title: "4. Ownership and Privacy",
          paragraphs: [
            "All campaign deliverables, data, and results belong exclusively to your agency and your clients. We enforce strict confidentiality and never contact your clients directly.",
          ],
        },
        {
          id: "reseller-penalty-recovery",
          title: "5. Penalty Recovery",
          paragraphs: [
            "If a client website suffers from a Google manual action or algorithmic drop, we diagnose root causes, clean up harmful issues or links, and execute a guideline-compliant recovery plan.",
          ],
        },
      ],
    },
    {
      id: "reseller-process",
      heading: "Our Process After You Choose Our SEO Reseller Services",
      intro:
        "Ranking By SEO follows a repeatable, transparent white-label fulfillment process tailored to each client account:",
      items: [
        {
          id: "reseller-proc-market-research",
          title: "1. Market Research",
          paragraphs: [
            "We study your client's industry, competitors, search demand, and seasonal trends to build an SEO strategy aligned with real buyer behavior.",
          ],
        },
        {
          id: "reseller-proc-website-audit",
          title: "2. Client Website Audit",
          paragraphs: [
            "A full technical, on-page, UX, and backlink audit identifies crawl issues, toxic links, and priority fixes needed for guideline compliance.",
          ],
        },
        {
          id: "reseller-proc-keyword-research",
          title: "3. Keyword Research",
          paragraphs: [
            "Using Ahrefs, SEMrush, and Google Keyword Planner, we map high-intent short-tail and long-tail keywords balanced for volume, difficulty, and conversion potential.",
          ],
        },
        {
          id: "reseller-proc-on-page",
          title: "4. On-Page SEO",
          paragraphs: [
            "We optimize meta titles, descriptions, headings, image alt text, URL structure, and Core Web Vitals so client pages rank higher and convert better.",
          ],
        },
        {
          id: "reseller-proc-content-marketing",
          title: "5. Content Marketing",
          paragraphs: [
            "Guided by content gap analysis and E-E-A-T principles, we produce search-intent-aligned blog posts and landing pages that attract traffic and backlinks.",
          ],
        },
        {
          id: "reseller-proc-technical-seo",
          title: "6. Technical SEO",
          paragraphs: [
            "We implement structured data, XML sitemaps, canonical tags, HTTPS checks, robots.txt tuning, and page speed improvements to strengthen crawlability.",
          ],
        },
        {
          id: "reseller-proc-local-seo",
          title: "7. Local SEO (If Necessary)",
          paragraphs: [
            "For regional businesses, we optimize Google Business Profiles, NAP citations, customer reviews, hyperlocal content, and local schema to win Local Pack visibility.",
          ],
        },
        {
          id: "reseller-proc-backlink-building",
          title: "8. Backlink Building",
          paragraphs: [
            "We earn white-hat editorial backlinks via outreach and guest contributions with natural anchor text distribution—safely lifting domain authority.",
          ],
        },
        {
          id: "reseller-proc-monitoring-reporting",
          title: "9. Performance Monitoring & Reporting",
          paragraphs: [
            "We track organic traffic, keyword rankings, backlinks, and conversions continuously—delivering white-label reports your agency can share directly with clients.",
          ],
        },
      ],
    },
    {
      id: "reseller-grow-agency",
      heading: "Grow Your Agency with White Label SEO Reseller Services",
      intro:
        "White-label optimization solutions enable you to expand your service offerings without hiring in-house SEO specialists. Here is a breakdown of the key benefits agencies enjoy:",
      columns: 2,
      items: [
        {
          id: "reseller-ben-more-clients",
          title: "Get More Clients",
          paragraphs: [
            "Expand your client roster while our white-label team handles SEO execution—allowing you to position your agency as a full-service digital partner.",
          ],
        },
        {
          id: "reseller-ben-max-revenue",
          title: "Maximize Your Revenue",
          paragraphs: [
            "Add recurring SEO revenue with minimal overhead—no recruiting, training, or payroll costs—protecting your profit margins as your agency scales.",
          ],
        },
        {
          id: "reseller-ben-seo-expertise",
          title: "Access to SEO Expertise",
          paragraphs: [
            "Tap into a seasoned team of SEO specialists who stay current on search algorithm updates and deliver cutting-edge optimization for your clients.",
          ],
        },
        {
          id: "reseller-ben-credibility",
          title: "Build Your Credibility",
          paragraphs: [
            "Consistent ranking gains under your brand strengthen market trust and nurture long-term client relationships that drive recurring retainers.",
          ],
        },
        {
          id: "reseller-ben-core-services",
          title: "Focus on Your Core Agency Services",
          paragraphs: [
            "Free your internal team from day-to-day SEO fulfillment so you can focus on design, development, paid media, and client growth.",
          ],
        },
        {
          id: "reseller-ben-data-driven",
          title: "Data-Driven Approach",
          paragraphs: [
            "We gather analytics and search performance insights before executing campaigns—ensuring every optimization delivers measurable client outcomes.",
          ],
        },
        {
          id: "reseller-ben-scalable",
          title: "Scalable SEO Solutions",
          paragraphs: [
            "Whether you need white-label SEO for a single account or dozens of client websites, our processes scale effortlessly alongside your agency.",
          ],
        },
        {
          id: "reseller-ben-faster-delivery",
          title: "Faster Project Delivery",
          paragraphs: [
            "Dedicated specialist pods complete audits, technical fixes, content, and outreach rapidly—giving your clients a smooth experience start to finish.",
          ],
        },
        {
          id: "reseller-ben-service-expansions",
          title: "Service Expansions",
          paragraphs: [
            "Outsource SEO fulfillment cost-effectively while maintaining high quality, rebranding every deliverable seamlessly under your agency's name.",
          ],
        },
        {
          id: "reseller-ben-performance-report",
          title: "SEO Performance Report",
          paragraphs: [
            "Forward white-label performance reports showing measurable keyword, traffic, and conversion progress—reinforcing client trust and retention.",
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
        id: "reseller-cs-1",
        metric: "320%",
        metricLabel: "Website Leads",
        industry: "Pranava Kerala Ayurvedic Clinic",
        serviceTag: "Health",
        logoSrc: "/images/rbs/pranava-kerala.png",
        ctaLabel: "See case study",
        href: "/case-studies/healthcare-seo",
      },
      {
        id: "reseller-cs-2",
        metric: "580%",
        metricLabel: "Website Leads",
        industry: "Ayurveda Treatment & Therapy",
        serviceTag: "Health",
        logoSrc: "/images/rbs/ayur-healthcare.png",
        ctaLabel: "See case study",
        href: "/case-studies/apex-dental-local-seo",
      },
      {
        id: "reseller-cs-3",
        metric: "550%",
        metricLabel: "Website Sales",
        industry: "Camping & Hiking",
        serviceTag: "Travel",
        logoSrc: "/images/rbs/dwights-outdoors.png",
        ctaLabel: "See case study",
        href: "/case-studies/outdoor-peaks-ecommerce",
      },
    ],
  },
  faq: {
    heading: "Frequently asked questions",
    intro:
      "The following frequently asked questions clarify your doubts about our SEO reseller services. We have answered some of the most common questions asked by our clients.",
    items: [
      {
        question: "What are SEO reseller services?",
        answer:
          "SEO reseller services allow agencies to outsource SEO execution to a specialized white-label partner and brand the work as their own—offering quality SEO to clients without hiring an in-house team.",
      },
      {
        question: "How does your white label SEO reseller program work?",
        answer:
          "You sell SEO under your agency brand and manage client relationships, while we handle strategy, implementation, and reporting behind the scenes to build your brand credibility.",
      },
      {
        question: "What activities are a part of your SEO reseller services?",
        answer:
          "Our reseller services include keyword research, technical website audits, on-page optimization, content creation, backlink building, technical SEO, and local SEO when needed.",
      },
      {
        question: "Why should I choose your SEO reseller program?",
        answer:
          "Our program delivers expert, strictly confidential white-label SEO fulfillment—letting you expand service offerings and boost revenue while we handle execution.",
      },
      {
        question: "Do you allow white labeling for your SEO reseller program?",
        answer:
          "Yes. Our SEO reseller program is 100% white-labeled so you can brand every strategy, deliverable, and report as your own.",
      },
      {
        question:
          "How do I figure out SEO pricing for my clients with your reseller services?",
        answer:
          "Consider industry benchmarks, client website size, niche competition, your agency's target margins, and our wholesale reseller pricing tiers.",
      },
      {
        question:
          "What level of support do you offer to SEO resellers who sell your services?",
        answer:
          "We provide ongoing partner support, technical assistance, campaign reporting, and strategic guidance so you have everything needed to sell and manage SEO under your brand.",
      },
    ],
  },
  blogSection: {
    heading: "Helpful Resources",
    subtitle:
      "Want to know more tips and tactics on how to drive traffic to your site and make your business grow? Take a peek at our blog section.",
    viewMoreLabel: "View More",
    viewMoreHref: "/blog",
    posts: [
      {
        id: "reseller-blog-1",
        title:
          "SEO Content Briefs: Strategies to Create More Focused and Search-Friendly Content",
        date: "October 30, 2026",
        excerpt:
          "Creating SEO content is much more than just choosing keywords and crafting headings. It requires...",
        imageSrc: "/images/blog/content-consolidation.svg",
        ctaLabel: "Read More",
        href: "/blog/query-fan-out-explained",
      },
      {
        id: "reseller-blog-2",
        title:
          "SEO Forecasting: Strategies to Predict and Plan Future Search Performance",
        date: "October 14, 2026",
        excerpt:
          "The emergence of AI Overviews and many other changes in online searches heavily impact how...",
        imageSrc: "/images/blog/AI-search-monitoring.jpg",
        ctaLabel: "Read More",
        href: "/blog/monitor-brand-in-ai-search",
      },
      {
        id: "reseller-blog-3",
        title:
          "Keyword Clustering: How to Group Keywords for Better SEO Performance",
        date: "September 24, 2026",
        excerpt:
          "Targeting numbers of similar keywords, one page at a time, often causes several issues like...",
        imageSrc: "/images/blog/query-fan-out.jpg",
        ctaLabel: "Read More",
        href: "/blog/schema-for-ecommerce",
      },
    ],
  },
};
