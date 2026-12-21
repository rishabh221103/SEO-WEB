import type { ServicePageContent } from "@/types";

export const linkBuildingService: ServicePageContent = {
  slug: "link-building",
  canonicalPath: "/services/link-building",
  metadata: {
    title: "Best Link Building Services Agency | Ranking By SEO",
    description:
      "Build website authority, improve search rankings, and drive qualified referral traffic with white-hat link building services, editorial outreach, and strategic content placement.",
    openGraph: {
      title: "Best Link Building Services Agency | Ranking By SEO",
      description:
        "White-hat backlink acquisition, digital outreach, and authority-building strategies tailored for sustainable organic growth.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Best Link Building Services Agency",
      description:
        "Authoritative backlinks earned through white-hat outreach and content placement.",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Digital Marketing Services", href: "/services" },
    { label: "Backlink Services" },
  ],
  hero: {
    h1: "Best Link Building Services Agency",
    intro:
      "High-quality link building services are essential for establishing website authority and improving search rankings. Ranking by SEO delivers white-hat link building through strategic outreach, editorial placements, and compelling content assets. Our proven methodology helps businesses earn authoritative backlinks that drive sustainable organic growth and qualified referral traffic.",
    primaryCta: { label: "See Case Studies", href: "/case-studies" },
    secondaryCta: { label: "See Packages", href: "/packages/link-building" },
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
    heading: "What Makes Our Link-Building Experts the Best in the Industry?",
    items: [
      {
        id: "lb-proven-track-record",
        title: "Proven Track Record",
        description:
          "Our team has partnered with leading brands across competitive industries to accelerate organic visibility and revenue. With over a decade of link acquisition experience, we deliver measurable ranking and authority gains.",
        iconName: "Award",
      },
      {
        id: "lb-continuous-learning",
        title: "Continuous Learning and Development",
        description:
          "Our outreach specialists stay ahead of search engine guidelines, algorithm updates, and publisher expectations—continuously refining our link-building frameworks for safe, lasting results.",
        iconName: "Brain",
      },
      {
        id: "lb-innovative-solvers",
        title: "Innovative Problem Solvers",
        description:
          "Rather than relying on generic link lists, we craft custom outreach angles, data-led assets, and niche publisher relationships that differentiate your backlink profile from competitors.",
        iconName: "Rocket",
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
    heading: "Custom Services We Provided as a Link Building Company",
    intro:
      "As a full-service link building agency, Ranking by SEO tailors every campaign to your niche, authority targets, and commercial priorities. Explore our specialized link acquisition capabilities designed to strengthen your search performance.",
    items: [
      {
        id: "lb-keyword-research",
        title: "High Value Keyword Research",
        iconName: "Search",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "We map high-intent target keywords and natural anchor text distributions so both readers and search engines understand page relevance without risking over-optimization. Data-backed keyword mapping aligns every earned backlink with priority commercial and informational pages.",
      },
      {
        id: "lb-market-analysis",
        title: "Niche-Specific Market Analysis",
        iconName: "BarChart3",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "We benchmark your competitors' backlink profiles to uncover their strongest referring domains, content formats, and authority gaps. Using these insights, we build a targeted outreach roadmap that helps your site earn stronger, more relevant placements.",
      },
      {
        id: "lb-backlink-audits",
        title: "Backlink Audits",
        iconName: "ShieldCheck",
        imageSrc: "/images/rbs/off_page_seo.png",
        description:
          "Our team audits your existing link profile to separate authoritative, helpful backlinks from spammy or broken URLs. We pinpoint lost link equity, identify toxic links that need remediation, and prepare replacement outreach to protect domain health.",
      },
      {
        id: "lb-guest-post",
        title: "Guest Post Link Building",
        iconName: "FileText",
        imageSrc: "/images/rbs/organic_seo.png",
        description:
          "Our editorial writers create insightful, original articles tailored to reputable industry publications. Placing well-researched guest contributions on relevant websites earns contextual backlinks, expands brand reach, and drives qualified referral visits.",
      },
      {
        id: "lb-infographic-outreach",
        title: "Infographic Outreach",
        iconName: "Layers",
        imageSrc: "/images/rbs/ecommerce_seo.png",
        description:
          "We design visually engaging infographics and data stories that publishers want to embed and cite. Pairing shareable visual assets with targeted blogger outreach earns natural editorial links and boosts referral engagement.",
      },
      {
        id: "lb-local-seo-links",
        title: "Local SEO Link Building",
        iconName: "Globe",
        imageSrc: "/images/rbs/local_seo.png",
        description:
          "For location-focused businesses, we earn citations and backlinks from trusted local directories, regional publications, and community organizations. We also monitor unlinked local brand mentions and convert them into authoritative links.",
      },
    ],
  },
  whyChooseUs: {
    heading: "Why you should choose our Link Building Services",
    intro:
      "Ranking By SEO brings over a decade of link acquisition expertise to help your website build lasting authority, attract relevant visitors, and outperform competitors in organic search.",
    imageSrc: "/images/rbs/mainimage-1.webp",
    imageAlt: "Ranking By SEO link building team",
    items: [
      {
        number: "1",
        title: "IMPROVE DOMAIN AUTHORITY",
        description:
          "Our targeted outreach earns editorial backlinks from vetted, authoritative websites in your niche—steadily increasing your domain credibility and search visibility month after month.",
      },
      {
        number: "2",
        title: "HIGHER REVENUE POTENTIALS",
        description:
          "Relevant backlinks funnel qualified, purchase-ready visitors directly to your key landing pages, lifting organic rankings and expanding long-term revenue opportunities.",
      },
      {
        number: "3",
        title: "LOWER BOUNCE RATES",
        description:
          "Because we place links within contextually aligned articles on trusted sites, referral visitors arrive genuinely interested in your topic—improving engagement and time on page.",
      },
      {
        number: "4",
        title: "TIME-SAVING OPTIONS",
        description:
          "Prospecting, vetting publishers, crafting pitches, and managing follow-ups require hundreds of hours. Our dedicated outreach specialists handle every step end-to-end.",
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
      "We value customer feedback as it inspires us to consistently improve the quality of our services. Here is what our happy clients have to say about our link building services:",
    items: [
      {
        id: "lb-rashmi",
        quote:
          "Ranking By SEO has helped my business grow. Their link building strategy is next level. The links are of high quality, and my business has ranked higher on Google after earning those backlinks. My website's organic traffic surged noticeably after starting the campaign.",
        name: "Rashmi",
        company: "Speechify.in",
        photoSrc: "/images/rbs/Kyle-Nelson.png",
      },
      {
        id: "lb-rajshree",
        quote:
          "I was struggling to get my website noticed before, but Ranking By SEO's team knew exactly how to earn quality backlinks for my niche. Thanks to their efforts, organic traffic grew steadily and we started seeing more leads and conversions. Smooth and reliable execution overall.",
        name: "RajShree",
        company: "CheggIndia",
        photoSrc: "/images/rbs/2-2-1.webp",
      },
    ],
  },
  accordions: [
    {
      id: "lb-smart-features",
      heading: "Smart Features Of Our Link Building Services",
      intro:
        "As a dedicated link building agency, Ranking by SEO combines editorial outreach, content upgrades, and technical link monitoring to secure authoritative backlinks that elevate search rankings.",
      items: [
        {
          id: "lb-broken-link-building",
          title: "1. Broken Link Building",
          paragraphs: [
            "Our specialists use advanced crawl tools to uncover dead outbound links on authoritative websites in your industry. When publishers have broken references, we create or match high-value replacement content on your site.",
            "This mutually beneficial outreach helps site owners fix poor user experiences while earning you contextual, authoritative backlinks.",
          ],
        },
        {
          id: "lb-resource-page-links",
          title: "2. Resource Page Link Building",
          paragraphs: [
            "We identify curated resource pages and industry roundups that align closely with your target audience and commercial topics, evaluating each prospect for domain authority, traffic, and topical fit.",
            "We then craft helpful guides or tools worthy of inclusion and run personalized outreach to secure lasting placements.",
          ],
        },
        {
          id: "lb-skyscraper-technique",
          title: "3. Skyscraper Technique",
          paragraphs: [
            "We analyze top-linked content in your niche to see what makes it reference-worthy, then produce substantially stronger assets featuring fresher data, clearer visuals, and deeper practical coverage.",
            "Next, we reach out to sites already linking to older resources and present your upgraded guide—earning editorial links from publishers already interested in the topic.",
          ],
        },
        {
          id: "lb-social-media-amplification",
          title: "4. Social Media Marketing",
          paragraphs: [
            "Strategic social distribution amplifies your best linkable assets in front of journalists, industry bloggers, and active niche communities.",
            "Higher content visibility sparks organic shares and natural editorial citations from writers looking for credible sources.",
          ],
        },
        {
          id: "lb-directory-submissions",
          title: "5. Directory Submissions",
          paragraphs: [
            "We selectively submit your business to reputable, industry-relevant and regional directories with consistent NAP details and well-written brand descriptions.",
            "Clean, vetted citations strengthen local trust signals and support stronger visibility in regional search results.",
          ],
        },
        {
          id: "lb-link-reclamation",
          title: "6. Link Reclamation",
          paragraphs: [
            "Using brand-monitoring tools, we track unlinked mentions of your company, products, or research across the web as well as previously earned links that were removed or pointed to 404 pages.",
            "We reach out to editors to turn existing mentions into live backlinks and restore lost link equity quickly.",
          ],
        },
      ],
    },
    {
      id: "lb-process",
      heading: "Our Process After You Choose Our Link Building Services",
      intro:
        "Every campaign follows a structured, transparent workflow designed to build clean authority safely and deliver measurable SEO impact.",
      items: [
        {
          id: "lb-proc-consultation",
          title: "1. Consultation with Client",
          paragraphs: [
            "We start with a discovery session to understand your growth goals, priority pages, target markets, and brand guidelines while auditing your current backlink profile and competitors.",
            "From there, we define clear KPIs, anchor-text guardrails, and realistic monthly acquisition milestones.",
          ],
        },
        {
          id: "lb-proc-opportunity-research",
          title: "2. Link Opportunity Research",
          paragraphs: [
            "Our prospectors vet hundreds of niche websites against strict quality criteria including organic traffic, domain authority, editorial standards, and audience relevance.",
            "Every qualified domain is organized into prioritized outreach lists tailored to your target pages.",
          ],
        },
        {
          id: "lb-proc-placement-acquisition",
          title: "3. Link Placement and Acquisition",
          paragraphs: [
            "Through personalized outreach and established publisher relationships, we secure contextual placements on genuine, relevant websites with natural anchor text and editorial surrounding copy.",
            "Every live link is verified for indexation, rel attributes, and placement quality.",
          ],
        },
        {
          id: "lb-proc-monitoring-reporting",
          title: "4. Monitoring and Reporting",
          paragraphs: [
            "You receive transparent monthly reports detailing every acquired URL, target page, anchor text, domain metrics, and referral/ranking movement.",
            "We continuously monitor link health so your backlink velocity and profile stay natural.",
          ],
        },
        {
          id: "lb-proc-link-cleanup",
          title: "5. Link Clean up",
          paragraphs: [
            "If your site has accumulated low-quality or spammy links in the past, we audit toxic domains, attempt link removal where practical, and prepare clean disavow files when warranted.",
            "Keeping your backlink profile clean protects against algorithmic volatility.",
          ],
        },
        {
          id: "lb-proc-ongoing-refinement",
          title: "6. Ongoing Maintenance and Strategy Refinement",
          paragraphs: [
            "As rankings shift and new priority pages launch, we recalibrate anchor ratios, target URLs, and outreach angles each month to keep momentum compounding.",
          ],
        },
        {
          id: "lb-proc-reclaiming-broken",
          title: "7. Reclaiming Broken Links",
          paragraphs: [
            "We routinely scan for broken inbound links caused by site migrations or URL updates and restore link equity via proper redirects or publisher updates.",
          ],
        },
        {
          id: "lb-proc-persuasive-social",
          title: "8. Creating Persuasive Social Media Content",
          paragraphs: [
            "We package your data studies, guides, and visual assets into shareable social posts that attract industry writers and earn natural secondary backlinks.",
          ],
        },
        {
          id: "lb-proc-tracking-analytics",
          title: "9. Tracking and Analytics",
          paragraphs: [
            "We connect link acquisition milestones to keyword rankings, organic traffic, referral sessions, and conversions in GA4 and Search Console to prove clear ROI.",
          ],
        },
      ],
    },
    {
      id: "lb-maximize-presence",
      heading: "Maximize Your Online Presence with Our Best Link Building Services",
      intro:
        "Choose Ranking by SEO for measurable link building campaigns built on experience and editorial precision—helping your brand earn authoritative backlinks that scale organic visibility.",
      columns: 2,
      items: [
        {
          id: "lb-authentic-company",
          title: "Authentic Link Building Company",
          paragraphs: [
            "With more than a decade of hands-on link acquisition experience, we have earned a strong reputation for consistent, sustainable ranking improvements across competitive industries.",
          ],
        },
        {
          id: "lb-tailor-made",
          title: "Tailor-made Approach",
          paragraphs: [
            "Every campaign is custom-built around your niche, competitive landscape, and audience demand—never a cookie-cutter link list—so every placement supports your specific commercial goals.",
          ],
        },
        {
          id: "lb-full-transparency",
          title: "Full Transparency",
          paragraphs: [
            "Receive detailed reporting on every acquired link, referring domain metrics, target URL, and ranking impact so you always know exactly how your investment performs.",
          ],
        },
        {
          id: "lb-dedicated-pm",
          title: "Project Manager dedicated to your project",
          paragraphs: [
            "A dedicated account manager oversees your campaign end-to-end and serves as your direct point of contact for strategy updates, approvals, and ongoing communication.",
          ],
        },
        {
          id: "lb-understandable-pros",
          title: "Understandable Link Building Professionals",
          paragraphs: [
            "Our seasoned outreach specialists stay current on search guidelines and combine technical SEO knowledge with creative editorial pitching to earn lasting, high-value backlinks.",
          ],
        },
        {
          id: "lb-affordable-services",
          title: "Affordable Link Building Services",
          paragraphs: [
            "We offer flexible link building packages designed for different budgets and growth stages—delivering strong ROI without compromising editorial or domain quality.",
          ],
        },
        {
          id: "lb-no-hidden-cost",
          title: "No Hidden Cost",
          paragraphs: [
            "All deliverables and pricing are clearly outlined in your proposal upfront, with zero surprise fees and complete clarity on where your budget is allocated.",
          ],
        },
        {
          id: "lb-google-guidelines",
          title: "Follow Google's Guidelines",
          paragraphs: [
            "Our white-hat outreach strictly follows search engine webmaster guidelines—building ethical, durable authority that protects your site from algorithmic penalties.",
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
        id: "lb-cs-1",
        metric: "340%",
        metricLabel: "Increase in Conversions",
        industry: "Insurance",
        serviceTag: "SEO & Link Building",
        logoSrc: "/images/rbs/icici-lombard-logo.png",
        ctaLabel: "See case study",
        href: "/case-studies/swiftshield-insurance-ppc",
      },
      {
        id: "lb-cs-2",
        metric: "460%",
        metricLabel: "Increase in Organic Traffic",
        industry: "EdTech",
        serviceTag: "Link Building",
        logoSrc: "/images/rbs/physics-wallah.png",
        ctaLabel: "See case study",
        href: "/case-studies/eduspire-academy-ppc",
      },
      {
        id: "lb-cs-3",
        metric: "879%",
        metricLabel: "Website Leads",
        industry: "Property",
        serviceTag: "SEO & Authority",
        logoSrc: "/images/rbs/Foreclosuresdaily-1.png",
        ctaLabel: "See case study",
        href: "/case-studies/real-estate-seo",
      },
    ],
  },
  faq: {
    heading: "Frequently asked questions",
    intro:
      "The following frequently asked questions clarify your doubts about our link building services. We have answered some of the most common questions asked by our clients.",
    items: [
      {
        question: "What are link building services?",
        answer:
          "Link building services help earn high-quality backlinks from authoritative websites to strengthen your site's search visibility. Ranking by SEO builds customized outreach strategies to grow domain authority and attract targeted organic traffic.",
      },
      {
        question: "Why are link building services important?",
        answer:
          "Quality backlinks remain one of the strongest ranking signals for search engines, indicating trust and topical credibility. Our link building campaigns help you build authority, rank higher, attract qualified traffic, and develop lasting industry relationships.",
      },
      {
        question: "How do link building services work?",
        answer:
          "We begin by researching high-value linking opportunities, then earn placements through strategic outreach, compelling content creation, and relationship building with relevant publishers across your industry.",
      },
      {
        question: "Can link building services guarantee a higher search engine ranking?",
        answer:
          "No ethical agency can guarantee exact search rankings due to evolving search algorithms, but we use proven white-hat strategies focused on link quality over quantity—building authoritative backlinks that drive long-term ranking growth.",
      },
      {
        question: "Is link building a one-time effort or an ongoing process?",
        answer:
          "Link building is an ongoing process for sustainable growth. We continually prospect new opportunities, monitor existing backlinks, and refine strategies based on performance so your link profile stays competitive.",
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
        id: "lb-blog-1",
        title: "Query Fan-Out Explained: How AI Search Expands Authority Signals",
        date: "June 15, 2026",
        excerpt:
          "Understand how modern AI search engines evaluate topical authority, citations, and off-page mentions...",
        imageSrc: "/images/blog/query-fan-out.jpg",
        ctaLabel: "Read More",
        href: "/blog/query-fan-out-explained",
      },
      {
        id: "lb-blog-2",
        title: "Schema for Ecommerce: Structured Data That Boosts Organic Visibility",
        date: "June 5, 2026",
        excerpt:
          "Pair strong backlink authority with clean structured data to earn richer search appearances...",
        imageSrc: "/images/blog/automotive-ppc.svg",
        ctaLabel: "Read More",
        href: "/blog/schema-for-ecommerce",
      },
      {
        id: "lb-blog-3",
        title: "How to Monitor Your Brand Citations in AI Search",
        date: "April 24, 2026",
        excerpt:
          "Track unlinked brand mentions and authoritative citations across both traditional SERPs and AI answers...",
        imageSrc: "/images/blog/AI-search-monitoring.jpg",
        ctaLabel: "Read More",
        href: "/blog/monitor-brand-in-ai-search",
      },
    ],
  },
};
