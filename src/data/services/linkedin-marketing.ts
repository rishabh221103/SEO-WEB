import type { ServicePageContent } from "@/types";

export const linkedinMarketingService: ServicePageContent = {
  slug: "linkedin-marketing",
  canonicalPath: "/services/linkedin-marketing",
  metadata: {
    title: "Expert LinkedIn Marketing Services in India | Ranking By SEO",
    description:
      "Boost B2B leads, brand credibility, and conversions with expert LinkedIn marketing services in India. Request a free proposal today.",
    openGraph: {
      title:
        "Expert LinkedIn Marketing Services That Boost Your Leads and Conversions",
      description:
        "Company Page optimization, LinkedIn Ads management, InMail campaigns, and B2B thought leadership.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Expert LinkedIn Marketing Services | Ranking By SEO",
      description:
        "Expand your B2B network and convert decision-makers with LinkedIn marketing.",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Digital Marketing Services", href: "/services" },
    { label: "Social Media Marketing", href: "/services/social-media-marketing" },
    { label: "LinkedIn Marketing" },
  ],
  hero: {
    h1: "Expert LinkedIn Marketing Services That Boost Your Leads and Conversions",
    intro:
      "Ranking By SEO is a trusted LinkedIn marketing agency in India that helps businesses boost their professional presence with expert marketing services. Our experts optimize your LinkedIn business profile by creating value-driven content to strategically expand your business network.",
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
      "Elevate Your Business Success with Our Trusted LinkedIn Marketing Agency in India",
    items: [
      {
        id: "li-lead-generation",
        title: "Lead Generation",
        description:
          "Our LinkedIn lead generation strategy will be focused on reaching the decision-makers in your industry. We will design specific campaigns to attract qualified prospects with optimized content, InMail campaigns, and strategic networking, thus always ensuring that the leads we produce are high-quality leads that convert.",
        iconName: "Target",
      },
      {
        id: "li-brand-awareness",
        title: "Brand Awareness",
        description:
          "Through engaging LinkedIn content and thought leadership, we enhance your visibility. Our team works on creating compelling company pages, employee advocacy programs, and industry-specific posts that help raise credibility while expanding reach across professional networks.",
        iconName: "Megaphone",
      },
      {
        id: "li-custom-strategy",
        title: "Custom Strategy Development",
        description:
          "Our experts help you in getting the right LinkedIn marketing strategy by personalizing it, according to your business objectives and audience. We align content calendars, engagement metrics, and performance tracking together for the perfect outcome. So, now your strategy perfectly aligns with your business objectives.",
        iconName: "Brain",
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
    heading: "What Features Should be Included in LinkedIn Marketing Services",
    intro:
      "LinkedIn is a popular professional networking platform. Over 82% of marketers use it for business promotion. Here is a look at the important features that should be a part of LinkedIn marketing services:",
    items: [
      {
        id: "li-company-page-setup",
        title: "LinkedIn Company Page Setup and Optimization",
        iconName: "Settings",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "Developing a sophisticated and visually alluring corporate profile on LinkedIn lays the groundwork for your marketing endeavor. We customize your company message, integrate keywords, highlight featured propositions, and refresh header imagery and accomplishments to reflect industry trends.",
      },
      {
        id: "li-content-creation",
        title: "Content Creation and Posting",
        iconName: "FileText",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "Around 96% of B2B content marketers use LinkedIn for organic social marketing. We generate value-centric, instructive posts across articles, images, and videos with systematic posting to showcase your industry expertise and deeply resonate with your intended audience.",
      },
      {
        id: "li-ads-management",
        title: "LinkedIn Ads Management",
        iconName: "Megaphone",
        imageSrc: "/images/rbs/ecommerce_seo.png",
        description:
          "Over 80% of B2B marketers worldwide use LinkedIn ads to drive faster results. We conduct thorough audience targeting, optimize ad creatives with compelling visuals and concise copy, and analyze performance metrics to ensure your ad spend delivers measurable results.",
      },
      {
        id: "li-audience-targeting",
        title: "Audience Targeting and Segmentation",
        iconName: "Users",
        imageSrc: "/images/rbs/local_seo.png",
        description:
          "Studies suggest that on average, LinkedIn audiences have 2x the buying power compared with average online audiences. We segment prospects by demographics, job titles, and industry to connect directly with decision-makers and influencers in your domain.",
      },
      {
        id: "li-showcase-pages",
        title: "LinkedIn Showcase Pages",
        iconName: "Layers",
        imageSrc: "/images/rbs/white_label_seo_services.png",
        description:
          "LinkedIn Showcase Pages offer a dedicated avenue to highlight distinct products, services, or initiatives. We craft bespoke visuals and immersive narratives tailored to the precise interests of distinct audience segments to boost visibility and engagement.",
      },
      {
        id: "li-groups-engagement",
        title: "LinkedIn Groups Engagement",
        iconName: "MessageSquare",
        imageSrc: "/images/rbs/off_page_seo.png",
        description:
          "Actively participating in relevant LinkedIn groups positions your brand as an industry thought leader. We contribute thoughtful insights, offer solutions to common challenges, build niche credibility, and foster long-term professional connections.",
      },
    ],
  },
  whyChooseUs: {
    heading: "Why Choose Our LinkedIn Marketing Services?",
    intro:
      "Partner with Ranking by SEO for measurable results in your LinkedIn marketing services. A proven track record and experienced experts ensure that your business will meet its growth targets on LinkedIn through strategic data-driven approaches.",
    imageSrc: "/images/rbs/mainimage-1.webp",
    imageAlt: "Ranking By SEO LinkedIn marketing team",
    items: [
      {
        number: "1",
        title: "COMPREHENSIVE SERVICES",
        description:
          "Our complete suite of LinkedIn marketing services spans every facet of your professional presence from optimizing your profile to creating lead-generation campaigns. Ranking by SEO's holistic approach guarantees consistent messaging across all touchpoints on LinkedIn.",
      },
      {
        number: "2",
        title: "MARKET EXPERTISE",
        description:
          "With years of specialized experience, our team understands the unique business landscape of LinkedIn. We stay updated on the latest platform updates and industry trends, crafting strategies that resonate with your target audience and drive engagement.",
      },
      {
        number: "3",
        title: "ADVANCED ANALYTICS",
        description:
          "We track campaign performance with advanced tracking tools, evaluating engagement rates, lead quality, and return on investment. Using data-driven techniques, Ranking by SEO continuously optimizes your LinkedIn marketing results.",
      },
      {
        number: "4",
        title: "COST-EFFECTIVE SOLUTIONS",
        description:
          "We maximize your marketing budget and focus on high-ROI activities that give campaigns better returns, delivering value from targeted strategies that create quality leads within your cost constraints.",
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
      "We value customer feedback as it inspires us to consistently improve the quality of our services. Here is what our happy clients have to say about our LinkedIn marketing services:",
    items: [
      {
        id: "li-farrokh",
        quote:
          "I was struggling to grow my social media presence and reach my target audience effectively. But then the RBS team created engaging and trendy content for my brand, which made my page go viral! I've seen a remarkable increase in engagement and brand awareness after getting RBS's social media marketing services.",
        name: "Farrokh",
        company: "localappliancerepairs.com.au",
        photoSrc: "/images/rbs/Sam-Mehdi.png",
      },
      {
        id: "li-stefan",
        quote:
          "The social media marketing services provided by Ranking By SEO have been a blessing for my business! They developed a customized social media strategy specifically for my business. I've had an increase in website traffic and sales almost immediately. I couldn't be happier with the results from the RBS team.",
        name: "Stefan",
        company: "Foreclosuresdaily.com",
        photoSrc: "/images/rbs/Kyle-Nelson.png",
      },
    ],
  },
  accordions: [
    {
      id: "li-process",
      heading: "Our Comprehensive LinkedIn Marketing Services Process",
      intro:
        "A structured B2B execution framework designed to turn profile visibility into qualified pipeline.",
      items: [
        {
          id: "li-audit-positioning",
          title: "1. Company Page & Executive Profile Audit",
          paragraphs: [
            "We audit your Company Page, banner, tagline, Featured section, and executive profiles to align messaging with your ideal buyer personas.",
          ],
        },
        {
          id: "li-content-advocacy",
          title: "2. Thought Leadership & Employee Advocacy Calendar",
          paragraphs: [
            "We create authoritative carousels, case-study posts, and industry commentary designed to spark comments and profile visits from decision-makers.",
          ],
        },
        {
          id: "li-ads-inmail",
          title: "3. Sponsored Content, Lead Gen Forms & InMail Optimization",
          paragraphs: [
            "We launch account-based LinkedIn Ads targeting specific job titles, company sizes, and industries, tracking every MQL and SQL in your CRM.",
          ],
        },
      ],
    },
    {
      id: "li-benefits",
      heading:
        "Driven Guaranteed Results with Our Proven LinkedIn Marketing Services",
      intro:
        "As one of the best Professional LinkedIn Marketing Agencies in India, we bring measurable results and promote the growth of your business. Here's what to expect from our Specialist LinkedIn Marketing Services:",
      items: [
        {
          id: "li-generate-leads",
          title: "Generate Relevant Leads",
          paragraphs: [
            "Capture high-intent B2B inquiries directly from decision-makers using Lead Gen Forms and targeted InMail outreach.",
          ],
        },
        {
          id: "li-brand-exposure",
          title: "Brand Exposure",
          paragraphs: [
            "Expand organic and paid reach across relevant industries, job functions, and target accounts.",
          ],
        },
        {
          id: "li-brand-credibility",
          title: "Establish Brand Credibility",
          paragraphs: [
            "Consistent thought leadership and case-study storytelling position your leadership team as trusted category experts.",
          ],
        },
        {
          id: "li-cost-effective-promo",
          title: "Cost-Effective Business Promotion",
          paragraphs: [
            "Focus spend exclusively on qualified decision-makers rather than broad consumer impressions.",
          ],
        },
        {
          id: "li-strategic-ad-campaigns",
          title: "Strategic Ad Campaigns",
          paragraphs: [
            "Run Sponsored Content, Message Ads, and Document Ads tailored to each stage of your B2B buyer journey.",
          ],
        },
        {
          id: "li-more-conversions",
          title: "Get More Conversions",
          paragraphs: [
            "Frictionless native lead forms and retargeting sequences turn engaged readers into booked sales calls.",
          ],
        },
        {
          id: "li-grow-network",
          title: "Grow Your Network",
          paragraphs: [
            "Build meaningful connections with partners, enterprise buyers, and industry peers.",
          ],
        },
        {
          id: "li-complement-seo",
          title: "Complement Your SEO",
          paragraphs: [
            "Drive branded search demand and high-authority B2B referral traffic alongside your organic SEO efforts.",
          ],
        },
        {
          id: "li-flexible-contracts",
          title: "Flexible Contracts",
          paragraphs: [
            "Month-to-month engagements that scale effortlessly with your pipeline targets.",
          ],
        },
        {
          id: "li-regular-reporting",
          title: "Regular Reporting",
          paragraphs: [
            "Transparent monthly reporting on impressions, engagement, CPL, and pipeline impact.",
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
        id: "li-cs-1",
        metric: "645%",
        metricLabel: "Website Sales",
        industry: "Printing",
        serviceTag: "SEO & Social",
        logoSrc: "/images/rbs/K12-print-1.png",
        ctaLabel: "See case study",
        href: "/case-studies/printing-seo",
      },
      {
        id: "li-cs-2",
        metric: "879%",
        metricLabel: "Website Leads",
        industry: "Property",
        serviceTag: "RealEstate SEO",
        logoSrc: "/images/rbs/Foreclosuresdaily-1.png",
        ctaLabel: "See case study",
        href: "/case-studies/real-estate-seo",
      },
      {
        id: "li-cs-3",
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
      "The following frequently asked questions clarify your doubts about our LinkedIn marketing services. We have answered some of the most common questions asked by our clients.",
    items: [
      {
        question: "What are LinkedIn marketing services?",
        answer:
          "Ranking by SEO's LinkedIn marketing services encompass optimizations and management of the corporation's presence on LinkedIn such as content creation, curation, targeted ads, analytics, and relationship development—all to foster lead generation and growth.",
      },
      {
        question: "Why should I hire a LinkedIn marketing agency?",
        answer:
          "A specialized B2B LinkedIn agency brings proven content frameworks, account-based ad targeting, and conversion tracking expertise that generate higher-quality leads at a lower cost per acquisition than trial-and-error campaigns.",
      },
      {
        question: "How can LinkedIn marketing services help my business?",
        answer:
          "LinkedIn connects your brand directly with C-suite decision-makers, procurement leads, and industry peers—accelerating trust, thought leadership, and inbound B2B sales conversations.",
      },
      {
        question: "Is LinkedIn marketing suitable for small businesses?",
        answer:
          "Yes. Small businesses, consultancies, and B2B startups can hyper-target exact job titles and local regions on modest budgets without competing against broad consumer ad spend.",
      },
      {
        question: "How can I get started with your LinkedIn marketing services?",
        answer:
          "Simply submit the Request A Free Proposal form on this page or call us directly. We will audit your current LinkedIn presence and share a custom strategy roadmap.",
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
        id: "li-social-listening",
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
        id: "li-social-media-musicians",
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
        id: "li-social-media-fashion",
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
