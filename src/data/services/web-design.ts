import type { ServicePageContent } from "@/types";

export const webDesignService: ServicePageContent = {
  slug: "web-design",
  canonicalPath: "/services/web-design",
  metadata: {
    title:
      "Professional Website Designing Services in India | Ranking By SEO",
    description:
      "Custom, responsive, and SEO-friendly website designing services in India—combining intuitive UX, fast Core Web Vitals, scalable architecture, and conversion-focused layouts.",
    openGraph: {
      title:
        "Professional Website Designing Services in India | Ranking By SEO",
      description:
        "Build a high-performing, brand-consistent website engineered for user engagement and search visibility.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Professional Website Designing Services in India",
      description:
        "Responsive, SEO-optimized web design tailored to convert visitors into customers.",
    },
  },
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Digital Marketing Services", href: "/services" },
    { label: "Web Design Services" },
  ],
  hero: {
    h1: "Professional Website Designing Services in India",
    intro:
      "Ranking By SEO offers expert website designing services in India—crafting custom websites with a consistent brand identity. Because over 75% of online users judge credibility by design, our team builds user-friendly interfaces featuring sleek aesthetics, responsive layouts, and seamless navigation.",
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
    heading: "Expert Web Design Agency in India",
    items: [
      {
        id: "wd-custom-design",
        title: "Custom Design Solutions",
        description:
          "We create bespoke website designs aligned seamlessly with your brand identity—helping your business stand out with a clean, visually compelling interface tailored to your goals.",
        iconName: "Sparkles",
      },
      {
        id: "wd-seo-optimized",
        title: "SEO-Optimized Websites",
        description:
          "Our designs go beyond aesthetics. We build clean site architecture, fast page speeds, and search-ready metadata so your website earns organic traffic from launch.",
        iconName: "Search",
      },
      {
        id: "wd-responsive-devices",
        title: "Responsive Across Devices",
        description:
          "Every layout adapts smoothly across desktops, tablets, and smartphones—delivering a consistent, engaging user experience on all modern browsers.",
        iconName: "Globe",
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
    heading: "Features That Should Be Included in Website Designing Services",
    intro:
      "An attractive, functional website boosts user interaction and lowers bounce rates. Here are the essential features included in our web designing services:",
    items: [
      {
        id: "wd-brilliant-layouts",
        title: "Brilliant Layouts",
        iconName: "Layers",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "Strategic visual hierarchy, balanced whitespace, and intuitive navigation blend aesthetics with usability—creating responsive layouts that deliver a smooth journey across devices.",
      },
      {
        id: "wd-custom-visuals",
        title: "Custom Design",
        iconName: "Sparkles",
        imageSrc: "/images/rbs/ecommerce_seo.png",
        description:
          "Every business has unique brand personality. Through tailored color palettes, typography, and bespoke graphics, we craft an authentic visual identity that builds recognition.",
      },
      {
        id: "wd-ux-design",
        title: "User Experience Design (UX)",
        iconName: "Users",
        imageSrc: "/images/rbs/off_page_seo.png",
        description:
          "Engaging UX design rooted in user behavior, accessibility, and clear navigation helps visitors find information effortlessly—lifting user satisfaction and conversion rates.",
      },
      {
        id: "wd-seo-friendly",
        title: "SEO-Friendly Design",
        iconName: "Search",
        imageSrc: "/images/rbs/organic_seo.png",
        description:
          "Clean HTML semantics, logical site architecture, keyword-aligned structure, and optimized metadata help search engines crawl and rank your website effectively.",
      },
      {
        id: "wd-high-performing",
        title: "High-Performing Web Designs",
        iconName: "Rocket",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "We prioritize fast load times, compressed media, clean code, CDN readiness, and cross-browser compatibility so performance supports both UX and search rankings.",
      },
      {
        id: "wd-maintenance-support",
        title: "Maintenance and Support",
        iconName: "ShieldCheck",
        imageSrc: "/images/rbs/seo_consulting_services.png",
        description:
          "Ongoing updates, security patches, bug fixes, performance monitoring, and content support keep your website secure, fast, and aligned with evolving web standards.",
      },
      {
        id: "wd-page-speed",
        title: "Page Load Speed Optimization",
        iconName: "TrendingUp",
        imageSrc: "/images/rbs/on_page_seo.png",
        description:
          "Visitors expect pages to load in under 2 seconds. Image compression, caching, and code minification keep load times crisp for better engagement and SEO.",
      },
      {
        id: "wd-content-placement",
        title: "Content Placement",
        iconName: "FileText",
        imageSrc: "/images/rbs/local_seo.png",
        description:
          "Thoughtful placement of headlines, visuals, concise copy, and strategic CTAs guides visitors naturally through your brand story toward conversion.",
      },
      {
        id: "wd-scalability",
        title: "Scalability",
        iconName: "Code2",
        imageSrc: "/images/rbs/technical_seo.png",
        description:
          "Modular design systems and clean, efficient architecture allow your website to grow smoothly with higher traffic, new product lines, and future integrations.",
      },
    ],
  },
  whyChooseUs: {
    heading: "Why Choose Our Website Designing Services in India?",
    intro:
      "Ranking By SEO brings together experienced web designers and SEO specialists to build visually compelling websites engineered for top search rankings:",
    imageSrc: "/images/rbs/mainimage-1.webp",
    imageAlt: "Ranking By SEO web design team",
    items: [
      {
        number: "1",
        title: "INDUSTRY EXPERIENCE",
        description:
          "Our proven cross-industry experience gives us deep insight into buyer expectations across sectors—ensuring strategic alignment with your business goals.",
      },
      {
        number: "2",
        title: "STUNNING & FUNCTIONAL DESIGNS",
        description:
          "We pair modern visual craft with intuitive functionality, creating engaging graphics and interfaces that captivate visitors and simplify navigation.",
      },
      {
        number: "3",
        title: "SKILLED TEAM",
        description:
          "Our collaborative team of web designers, UI/UX specialists, and developers brings unique expertise to every build with strict attention to quality.",
      },
      {
        number: "4",
        title: "24/7 SUPPORT",
        description:
          "Dedicated ongoing support keeps your website running smoothly around the clock and ensures prompt assistance whenever updates are needed.",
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
      "Check out the satisfaction and success achieved by our happy clients with our excellent services. We dedicatedly help their business thrive in this digital landscape:",
    items: [
      {
        id: "wd-ankan",
        quote:
          "Our business struggled to attract customers without a proper website. Ranking By SEO designed a unique, modern, and easy-to-use website for our brand that we can customize effortlessly—lifting our sales significantly.",
        name: "Ankan",
        company: "Metrogroup.solutions",
        photoSrc: "/images/rbs/Kyle-Nelson.png",
      },
      {
        id: "wd-gaurav",
        quote:
          "Ranking By SEO elevated our brand's online presence with a smooth, user-friendly website. We asked for a vibrant, visual design and got exactly what we envisioned with fast, custom execution.",
        name: "Gaurav",
        company: "yuvajobs.com",
        photoSrc: "/images/rbs/2-2-1.webp",
      },
    ],
  },
  accordions: [
    {
      id: "wd-process",
      heading: "Our Process After You Choose Our Website Designing Services",
      intro:
        "Ranking By SEO follows a structured, collaborative design and development workflow to launch fast, engaging, conversion-ready websites:",
      items: [
        {
          id: "wd-proc-discussion",
          title: "1. Project Discussion",
          paragraphs: [
            "We start with a collaborative discovery session to understand your business goals, brand preferences, project scope, and functional requirements so our design roadmap aligns with your vision.",
          ],
        },
        {
          id: "wd-proc-research",
          title: "2. Audience & Competition Research",
          paragraphs: [
            "We analyze target user behaviors alongside competitor websites to uncover differentiation opportunities and ensure your new site resonates with ideal buyers.",
          ],
        },
        {
          id: "wd-proc-planning-pitching",
          title: "3. Design Planning & Pitching",
          paragraphs: [
            "Our designers map out wireframes, UI components, typography, and visual aesthetics—presenting clear concepts and incorporating your feedback at every step.",
          ],
        },
        {
          id: "wd-proc-development",
          title: "4. Website Development",
          paragraphs: [
            "We translate approved designs into a responsive, scalable, and dynamic website using modern coding standards and seamless feature integrations.",
          ],
        },
        {
          id: "wd-proc-ux-optimization",
          title: "5. User Experience Optimization",
          paragraphs: [
            "Rigorous usability testing refines navigation flows, accessibility, and interactive touchpoints—removing friction so visitors convert effortlessly.",
          ],
        },
        {
          id: "wd-proc-seo-optimization",
          title: "6. SEO Optimization",
          paragraphs: [
            "We implement clean heading structure, keyword-aligned page layouts, meta tags, and search-engine best practices so your site is built to rank from day one.",
          ],
        },
        {
          id: "wd-proc-content-publishing",
          title: "7. Content Publishing",
          paragraphs: [
            "We format and publish engaging copy, visuals, and multimedia elements into a cohesive brand narrative across every page.",
          ],
        },
        {
          id: "wd-proc-speed-optimization",
          title: "8. Loading Speed Optimization",
          paragraphs: [
            "Image optimization, browser caching, and asset minification ensure fast page load times across desktop and mobile networks.",
          ],
        },
        {
          id: "wd-proc-performance-testing",
          title: "9. Performance Testing",
          paragraphs: [
            "We test responsiveness, cross-browser compatibility, forms, and load stability to eliminate bottlenecks before launch.",
          ],
        },
        {
          id: "wd-proc-launching",
          title: "10. Website Launching",
          paragraphs: [
            "After final QA checks, we coordinate a smooth staging-to-production launch and monitor live site health immediately post-deployment.",
          ],
        },
        {
          id: "wd-proc-maintenance",
          title: "11. Post-Launch Maintenance",
          paragraphs: [
            "Ongoing security updates, backups, performance checks, and feature enhancements keep your website fast, secure, and competitive.",
          ],
        },
      ],
    },
    {
      id: "wd-benefits",
      heading: "Benefits of Choosing Our Website Designing Services",
      intro:
        "Ranking By SEO helps you build a strong, conversion-ready digital presence. Here are the key benefits you gain with our web designing services:",
      columns: 2,
      items: [
        {
          id: "wd-ben-latest-tools",
          title: "Access to Latest Design Tools & Technologies",
          paragraphs: [
            "We leverage modern design frameworks and web technologies so your site benefits from contemporary visuals, speed, and reliable functionality.",
          ],
        },
        {
          id: "wd-ben-brand-consistency",
          title: "Ensure Brand Consistency",
          paragraphs: [
            "Every color, font, layout, and visual element aligns strictly with your brand guidelines—building a recognizable, trustworthy online identity.",
          ],
        },
        {
          id: "wd-ben-brand-presence",
          title: "Build a Solid Brand Presence",
          paragraphs: [
            "Cohesive design strategies and brand-centric visuals improve recognition and turn your website into a strong extension of your company.",
          ],
        },
        {
          id: "wd-ben-conversion-oriented",
          title: "Conversion-Oriented Approach",
          paragraphs: [
            "User-centric layouts paired with clear calls-to-action guide visitors toward inquiries, bookings, and purchases to lift conversion rates.",
          ],
        },
        {
          id: "wd-ben-better-ux",
          title: "Better User Experience",
          paragraphs: [
            "Intuitive interfaces and responsive navigation create a smooth, frustration-free on-site journey for every visitor.",
          ],
        },
        {
          id: "wd-ben-scalable-designs",
          title: "Scalable Designs",
          paragraphs: [
            "Flexible, modular layouts provide a solid foundation to add new pages, content, and features smoothly as your business grows.",
          ],
        },
        {
          id: "wd-ben-responsive-functional",
          title: "Responsive & Functional Websites",
          paragraphs: [
            "Our responsive, functional designs guarantee smooth performance across desktops, tablets, and smartphones—adapting seamlessly to every screen size.",
          ],
        },
        {
          id: "wd-ben-minimal-bounce",
          title: "Ensure Minimal Bounce Rates",
          paragraphs: [
            "Fast load speeds, intuitive navigation, and engaging layouts keep visitors exploring your offerings longer and reduce bounce rates.",
          ],
        },
        {
          id: "wd-ben-improve-seo",
          title: "Improve Your SEO",
          paragraphs: [
            "Clean site architecture, optimized content structure, and search-friendly layouts position your website to rank higher in search results.",
          ],
        },
        {
          id: "wd-ben-cost-effective",
          title: "Cost-Effective Services",
          paragraphs: [
            "Value-driven web design packages deliver agency-grade aesthetics and technical quality while fitting comfortably within your budget.",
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
        id: "wd-cs-1",
        metric: "645%",
        metricLabel: "Website Sales",
        industry: "Printing",
        serviceTag: "SEO",
        logoSrc: "/images/rbs/k12-print.png",
        ctaLabel: "See case study",
        href: "/case-studies/printing-seo",
      },
      {
        id: "wd-cs-2",
        metric: "879%",
        metricLabel: "Website Leads",
        industry: "Property",
        serviceTag: "RealEstate SEO",
        logoSrc: "/images/rbs/Foreclosuresdaily-1.png",
        ctaLabel: "See case study",
        href: "/case-studies/real-estate-seo",
      },
      {
        id: "wd-cs-3",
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
      "There are queries related to Ranking By SEO India and its services that might come to your mind. As stringent professionals, we are always happy to answer your questions and help clear your doubts in person.",
    items: [
      {
        question: "Are website designing services worth it?",
        answer:
          "Yes. Professional website designing gives your business a strong competitive edge—improving user experience, retaining visitors, and ensuring clean technical implementation.",
      },
      {
        question: "Do you offer custom website designing services?",
        answer:
          "Yes. Every design is customized to match your specific business goals, brand identity, and target audience so your website stands out.",
      },
      {
        question:
          "Is your website designing services available for small businesses as well?",
        answer:
          "Yes. We provide accessible, scalable web design packages tailored for small businesses and growing enterprises alike.",
      },
      {
        question: "Can you tell me about your website design costs?",
        answer:
          "Website design pricing depends on design complexity, page count, custom features, and integrations. We offer tailored packages to match your exact requirements.",
      },
      {
        question: "Can I customize my website development plan mid-way?",
        answer:
          "Yes. Our flexible plans allow you to add features or adjust design scope mid-way as your business needs evolve.",
      },
      {
        question:
          "Is there a contract period for your website designing services?",
        answer:
          "We offer flexible monthly engagements without rigid long-term lock-ins, allowing you to continue based on the results delivered.",
      },
      {
        question:
          "Why should I trust Ranking By SEO's website designing services?",
        answer:
          "Our experienced web designers and developers bring a proven cross-industry track record backed by transparent communication and a strong focus on client satisfaction.",
      },
    ],
  },
  blogSection: {
    heading: "Helpful Resources",
    subtitle:
      "Have a look through our blog section to know more about our Web designing services.",
    viewMoreLabel: "View More",
    viewMoreHref: "/blog",
    posts: [
      {
        id: "wd-blog-1",
        title:
          "Website Marketing: How to Turn Your Website Into a Lead Generation Machine",
        date: "August 27, 2026",
        excerpt:
          "Businesses invest heavily in their websites to drive traffic, but they often struggle to generate...",
        imageSrc: "/images/blog/automotive-ppc.svg",
        ctaLabel: "Read More",
        href: "/blog/query-fan-out-explained",
      },
      {
        id: "wd-blog-2",
        title: "Real Estate Website Must-Haves: Design, SEO, and UX",
        date: "July 18, 2025",
        excerpt:
          "People nowadays search for homes and properties online to buy. 43% buyers initiate the entire...",
        imageSrc: "/images/blog/query-fan-out.jpg",
        ctaLabel: "Read More",
        href: "/blog/schema-for-ecommerce",
      },
      {
        id: "wd-blog-3",
        title:
          "How to Create an SEO-Optimized Website for Your Plastic Surgery Practice",
        date: "March 25, 2025",
        excerpt:
          "In today's internet-dominated world, people search everything online – medical services are no exception. A...",
        imageSrc: "/images/blog/AI-search-monitoring.jpg",
        ctaLabel: "Read More",
        href: "/blog/monitor-brand-in-ai-search",
      },
      {
        id: "wd-blog-4",
        title:
          "How to Create an SEO-Friendly Doctor Website: A Step-by-Step Guide",
        date: "March 19, 2025",
        excerpt:
          "In a digital-first healthcare landscape, having a professional Doctor website design is no longer an...",
        imageSrc: "/images/blog/ppc-professional-services.svg",
        ctaLabel: "Read More",
        href: "/blog/query-fan-out-explained",
      },
      {
        id: "wd-blog-5",
        title: "How to Design a SEO-Friendly Website for Your Restaurant",
        date: "March 10, 2025",
        excerpt:
          "Having only a website will not help you make your restaurant business successful. A good...",
        imageSrc: "/images/blog/content-consolidation.svg",
        ctaLabel: "Read More",
        href: "/blog/schema-for-ecommerce",
      },
      {
        id: "wd-blog-6",
        title:
          "How to Design a Professional and SEO-Friendly Website for Your Law Firm",
        date: "February 28, 2025",
        excerpt:
          "81% of people research online before hiring a law firm. So being a law professional,...",
        imageSrc: "/images/blog/content-syndication.svg",
        ctaLabel: "Read More",
        href: "/blog/monitor-brand-in-ai-search",
      },
    ],
  },
};
