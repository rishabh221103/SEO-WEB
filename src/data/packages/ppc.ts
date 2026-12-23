import type { PackagePageData } from "@/components/sections/package/PackagePageTemplate";

export const ppcPackagesData: PackagePageData = {
  canonicalPath: "/packages/ppc",
  metadata: {
    title: "Affordable PPC Management Packages in India | Ranking By SEO",
    description:
      "Compare transparent PPC management packages in India across Google Ads, Microsoft Ads, and Meta Ads—including keyword research, ad copy A/B testing, conversion tracking, and ROAS reporting.",
    openGraph: {
      title: "Affordable PPC Management Packages in India | Ranking By SEO",
      description:
        "ROI-driven monthly PPC packages tailored for startups, growing SMBs, and high-budget enterprise campaigns.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Affordable PPC Management Packages in India",
      description:
        "Transparent Google Ads, Microsoft Ads, and Meta Ads management packages.",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Packages" },
    { label: "PPC Management Packages" },
  ],
  hero: {
    h1: "Affordable PPC Management Packages in India",
    intro:
      "Capture instant high-intent leads and maximize return on ad spend with Ranking By SEO's transparent PPC management packages. Built for Google Ads, Microsoft Advertising, and Meta Ads, every plan includes granular keyword targeting, ad copy testing, conversion tracking, and ongoing bid optimization.",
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
    heading: "Choose the Right PPC Management Package for Your Budget",
    intro:
      "Transparent monthly management fees with 100% ad-account ownership—scale across Search, Shopping, Display, and Paid Social.",
    tableColumnTitle: "PPC Management Deliverables",
    tiers: [
      {
        id: "ppc-basic",
        name: "Basic",
        subtitle: "Ideal for local & starter ad budgets",
        price: "₹16,499",
        billingCycle: "/ month",
        keywordsLimit: "Up to 50 Keywords · 1 Ad Network",
        ctaLabel: "Get Started",
        ctaHref: "/#request-quote",
      },
      {
        id: "ppc-advanced",
        name: "Advanced",
        subtitle: "Built for growing lead-gen & SMBs",
        price: "₹28,999",
        billingCycle: "/ month",
        badge: "Most Popular",
        highlighted: true,
        keywordsLimit: "Up to 150 Keywords · 2 Ad Networks",
        ctaLabel: "Get Started",
        ctaHref: "/#request-quote",
      },
      {
        id: "ppc-premium",
        name: "Premium",
        subtitle: "Multi-channel Search, Shopping & Meta Ads",
        price: "₹49,999",
        billingCycle: "/ month",
        keywordsLimit: "Up to 350 Keywords · 3 Ad Networks",
        ctaLabel: "Get Started",
        ctaHref: "/#request-quote",
      },
      {
        id: "ppc-supreme",
        name: "Supreme",
        subtitle: "High-spend enterprise & eCommerce scale",
        price: "₹82,999",
        billingCycle: "/ month",
        keywordsLimit: "Unlimited Keywords · Omnichannel",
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
    heading: "Why Choose Ranking By SEO's PPC Management Packages?",
    intro:
      "We pair certified ad platform expertise with disciplined budget pacing and conversion tracking so your paid campaigns generate profitable leads:",
    imageSrc: "/images/rbs/mainimage-1.webp",
    imageAlt: "Ranking By SEO PPC team",
    items: [
      {
        number: "1",
        title: "CERTIFIED PPC SPECIALISTS",
        description:
          "Managed by Google Ads and Meta Ads certified buyers experienced across lead generation and eCommerce.",
      },
      {
        number: "2",
        title: "ZERO WASTED AD SPEND",
        description:
          "Regular search term reviews, negative keyword exclusions, and geo/device bid tuning keep budgets focused on buyers.",
      },
      {
        number: "3",
        title: "CONVERSION-FIRST LANDING PAGES",
        description:
          "We align ad messaging with landing page structure and clear CTAs to lift Quality Scores and lower cost-per-lead.",
      },
      {
        number: "4",
        title: "TRANSPARENT BILLING & REPORTING",
        description:
          "You pay ad networks directly with 100% account ownership and receive clear weekly or monthly ROI reports.",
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
      "See how our PPC management packages help businesses capture qualified leads and scale conversions:",
    items: [
      {
        id: "ppc-pkg-vineel",
        quote:
          "Ranking By SEO's PPC strategies were amazing. Website traffic grew quickly and our practice scaled steadily with consistent qualified leads.",
        name: "Vineel",
        company: "carolinespringsdental.com.au",
        photoSrc: "/images/rbs/Kyle-Nelson.png",
      },
      {
        id: "ppc-pkg-mat",
        quote:
          "I was hesitant at first, but their PPC plan was worth every penny—we are getting more leads than ever while their team handles every optimization.",
        name: "Mat Campbell",
        company: "sers.net.au",
        photoSrc: "/images/rbs/2-2-1.webp",
      },
    ],
  },
  faq: {
    heading: "Frequently asked questions",
    intro:
      "Have questions about our PPC management packages, ad spend, or reporting cadence? Here are answers to common questions:",
    items: [
      {
        question: "What are PPC management packages?",
        answer:
          "PPC management packages bundle structured paid advertising tasks—including account setup, keyword research, ad copy creation, bid optimization, conversion tracking, and regular performance reporting.",
      },
      {
        question: "How do I select the right PPC management package for my business?",
        answer:
          "Selection depends on your monthly ad spend, target networks (Google Ads, Microsoft Ads, Meta Ads), keyword volume, and market competition. Our team helps match or customize a plan to your goals.",
      },
      {
        question: "How often are PPC campaigns reviewed and optimized?",
        answer:
          "Campaigns are reviewed and refined on a regular weekly, bi-weekly, or monthly schedule depending on your package tier and spend velocity.",
      },
      {
        question: "What is the difference between standard PPC packages and custom solutions?",
        answer:
          "Standard packages provide a clear, predictable scope of deliverables for typical lead-gen or eCommerce budgets, while custom solutions tailor multi-region, high-spend, or complex funnel requirements.",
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
        id: "ppc-pkg-blog-1",
        title:
          "Automotive PPC: Proven PPC Strategies to Drive Dealership Inquiries",
        date: "June 15, 2026",
        excerpt:
          "Generating consistent dealership inquiries requires tight keyword intent and local ad targeting...",
        imageSrc: "/images/blog/automotive-ppc.svg",
        ctaLabel: "Read More",
        href: "/blog/claude-skills-for-ppc-marketers",
      },
      {
        id: "ppc-pkg-blog-2",
        title: "PPC for Fashion Brands: How to Target High-Intent Shoppers",
        date: "June 5, 2026",
        excerpt:
          "Scale apparel revenue with Google Shopping, Performance Max, and Meta catalog ads...",
        imageSrc: "/images/blog/ppc-fashion-brands.svg",
        ctaLabel: "Read More",
        href: "/blog/schema-for-ecommerce",
      },
      {
        id: "ppc-pkg-blog-3",
        title:
          "PPC for Professional Services: Complete Growth Guide for Lead Generation",
        date: "April 24, 2026",
        excerpt:
          "Capture high-value B2B and local service leads with conversion-tuned PPC campaigns...",
        imageSrc: "/images/blog/ppc-professional-services.svg",
        ctaLabel: "Read More",
        href: "/blog/query-fan-out-explained",
      },
    ],
  },
};
