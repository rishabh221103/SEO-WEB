import type { PackagePageData } from "@/components/sections/package/PackagePageTemplate";

export const digitalMarketingPackagesData: PackagePageData = {
  canonicalPath: "/packages/digital-marketing",
  metadata: {
    title:
      "Affordable Digital Marketing Packages in India | Ranking By SEO",
    description:
      "Integrated monthly digital marketing packages combining SEO, content marketing, social media management (SMO), PPC advertising, email marketing, and CRO for full-funnel growth.",
    openGraph: {
      title:
        "Affordable Digital Marketing Packages in India | Ranking By SEO",
      description:
        "Full-funnel digital marketing plans bundling SEO, PPC, SMM, and content marketing under one ROI-focused strategy.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Affordable Digital Marketing Packages in India",
      description:
        "Multi-channel digital marketing bundles tailored for startups, SMBs, and enterprises.",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Packages" },
    { label: "Digital Marketing Packages" },
  ],
  hero: {
    h1: "Affordable Digital Marketing Packages in India",
    intro:
      "Grow faster with integrated digital marketing packages that unite SEO, content marketing, social media management (SMO), pay-per-click (PPC) advertising, and conversion optimization under one cohesive growth plan—built for measurable traffic, leads, and ROI.",
    primaryCta: { label: "Compare Plans", href: "#packages-table" },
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
  plansSection: {
    heading: "Choose Your Integrated Digital Marketing Package",
    intro:
      "Every bundle coordinates organic search, paid acquisition, and social engagement under a single dedicated strategist.",
    tableColumnTitle: "Digital Marketing Deliverables",
    tiers: [
      {
        id: "dm-basic",
        name: "Basic",
        subtitle: "Starter bundle for small businesses & startups",
        price: "₹32,999",
        billingCycle: "/ month",
        keywordsLimit: "SEO (50 Keywords) + SMO + PPC Setup",
        ctaLabel: "Get Started",
        ctaHref: "/#request-quote",
      },
      {
        id: "dm-advanced",
        name: "Advanced",
        subtitle: "Multi-channel growth for expanding brands",
        price: "₹57,999",
        billingCycle: "/ month",
        badge: "Most Popular",
        highlighted: true,
        keywordsLimit: "SEO (80 Keywords) + SMM + Google/Meta Ads",
        ctaLabel: "Get Started",
        ctaHref: "/#request-quote",
      },
      {
        id: "dm-premium",
        name: "Premium",
        subtitle: "Aggressive omnichannel lead generation",
        price: "₹99,999",
        billingCycle: "/ month",
        keywordsLimit: "SEO (120 Keywords) + Full SMM + PPC + CRO",
        ctaLabel: "Get Started",
        ctaHref: "/#request-quote",
      },
      {
        id: "dm-supreme",
        name: "Supreme",
        subtitle: "Custom enterprise & multi-region scale",
        price: "₹1,64,999",
        billingCycle: "/ month",
        keywordsLimit: "200+ Keywords + Full-Funnel Paid & AI SEO",
        ctaLabel: "Get Custom Quote",
        ctaHref: "/#request-quote",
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
  whyChooseUs: {
    heading: "Why Choose Our Digital Marketing Packages?",
    intro:
      "Instead of coordinating fragmented freelancers across SEO, paid ads, and social media, our integrated bundles align every channel around shared revenue goals:",
    imageSrc: "/images/rbs/mainimage-1.webp",
    imageAlt: "Ranking By SEO digital marketing team",
    items: [
      {
        number: "1",
        title: "UNIFIED MULTI-CHANNEL STRATEGY",
        description:
          "SEO, PPC, social media, and content reinforce one another—lowering customer acquisition costs and accelerating brand trust.",
      },
      {
        number: "2",
        title: "SPECIALIST PODS FOR EVERY CHANNEL",
        description:
          "Your account is backed by certified SEO strategists, PPC media buyers, social designers, and conversion copywriters.",
      },
      {
        number: "3",
        title: "CONSISTENT BRAND MESSAGING",
        description:
          "Keep messaging, offers, and visual identity aligned across Google Search, social feeds, landing pages, and email.",
      },
      {
        number: "4",
        title: "TRANSPARENT FULL-FUNNEL ROI",
        description:
          "Unified reporting connects rankings, ad spend, leads, and conversions so you can see exactly which channels drive growth.",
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
      "Hear how businesses scale faster by bundling SEO, PPC, and social media under one dedicated team:",
    items: [
      {
        id: "dm-pkg-vineel",
        quote:
          "Combining SEO and paid search with Ranking By SEO transformed our patient inquiries. Traffic and bookings climbed steadily while every campaign stayed ROI-positive.",
        name: "Vineel",
        company: "carolinespringsdental.com.au",
        photoSrc: "/images/rbs/Kyle-Nelson.png",
      },
      {
        id: "dm-pkg-sam",
        quote:
          "Within six months of starting with Ranking By SEO, our organic traffic surged and 14 core keywords hit page one—giving our sales pipeline consistent momentum.",
        name: "Sam Mehdi",
        company: "Cos Freight",
        photoSrc: "/images/rbs/2-2-1.webp",
      },
    ],
  },
  faq: {
    heading: "Frequently asked questions",
    intro:
      "Have questions about what is included, pricing, or selecting the right digital marketing package? Here are answers to common questions:",
    items: [
      {
        question: "What are digital marketing packages?",
        answer:
          "Digital marketing packages bundle core online growth channels—including SEO, content marketing, social media management (SMO), pay-per-click (PPC) advertising, email marketing, and CRO—into one coordinated monthly plan.",
      },
      {
        question: "How is digital marketing pricing determined?",
        answer:
          "Pricing depends on the mix of channels included, campaign complexity, target audience size, keyword/ad volume, and engagement scope—scaling smoothly from Basic (₹32,999/mo) to Supreme (₹1,64,999/mo).",
      },
      {
        question: "How do I select the right digital marketing package for my business?",
        answer:
          "Start by defining your primary growth goal (local leads, eCommerce revenue, or national brand awareness), target timeline, and monthly budget. Our strategists help match or customize the best-fit tier.",
      },
      {
        question: "What are the benefits of investing in a digital marketing package?",
        answer:
          "Bundling channels ensures consistent brand messaging, shared audience insights between SEO and PPC, access to specialist tools, and stronger overall ROI compared to siloed vendors.",
      },
      {
        question: "How often should I review my digital marketing package?",
        answer:
          "We review campaign performance monthly and adjust channel mix, budgets, and keyword priorities as seasonal demand and business goals evolve.",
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
        id: "dm-pkg-blog-1",
        title: "Query Fan-Out Explained: How AI Search Expands Ranking Signals",
        date: "June 15, 2026",
        excerpt:
          "Connect SEO, content, and brand citations to win visibility across modern AI search...",
        imageSrc: "/images/blog/query-fan-out.jpg",
        ctaLabel: "Read More",
        href: "/blog/query-fan-out-explained",
      },
      {
        id: "dm-pkg-blog-2",
        title:
          "PPC for Professional Services: Complete Growth Guide for Lead Generation",
        date: "June 5, 2026",
        excerpt:
          "Pair high-intent paid search with conversion landing pages for faster qualified leads...",
        imageSrc: "/images/blog/ppc-professional-services.svg",
        ctaLabel: "Read More",
        href: "/blog/claude-skills-for-ppc-marketers",
      },
      {
        id: "dm-pkg-blog-3",
        title: "How to Monitor Your Brand Citations in AI Search",
        date: "April 24, 2026",
        excerpt:
          "Measure cross-channel brand visibility across organic search, social, and AI answers...",
        imageSrc: "/images/blog/AI-search-monitoring.jpg",
        ctaLabel: "Read More",
        href: "/blog/monitor-brand-in-ai-search",
      },
    ],
  },
};
