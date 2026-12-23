import type {
  BlogPostItem,
  CaseStudyItem,
  ClientProfile,
  DetailedReview,
  FaqCategory,
  HeroTestimonial,
  PackageHighlight,
  ProcessStep,
  ReasonItem,
  ServiceItem,
  StatItem,
  TabbedService,
  WhyChoosePillar,
} from "@/types";

export const heroData = {
  heading: "India’s Leading AI – Inclusive SEO Company Since 2010",
  featuredHeading: "Our Work Featured On",
  featuredMedia: [
    "SiliconIndia",
    "HuffPost",
    "Entrepreneur",
    "Business Standard",
    "The Print",
    "YourStory",
    "Social Media Today",
    "Simplilearn",
  ],
  testimonials: [
    {
      id: "hanan-nagi",
      author: "Hanan Nagi says ,",
      headline: "“I Recommend”",
      quote:
        "It is our pleasure to recommend services of Ranking By SEO. They have done a fantastic job of optimizing our site",
      locationAndDomain: "UAE | Hni.ae",
    },
    {
      id: "peter-fabian",
      author: "Peter Fabian says ,",
      headline: "“Happy to Share”",
      quote:
        "With the knowledge that our online image is in good hands, and that it is growing stronger and more reputable with each passing day, Lalit Sharma and his company Ranking By SEO has my highest recommendation and I believe he would also be a tremendous asset for your company.",
      locationAndDomain: "Canada | usace.com",
    },
    {
      id: "yuri-amsellem",
      author: "Yuri Amsellem says ,",
      headline: "“Game-Changer for Growth”",
      quote:
        "This is to recommend Ranking By SEO as a reliable and professional company, They have been handling all our search engine optimization matters for a long time, and have always been very helpful and efficient.",
      locationAndDomain: "USA | cateringofparis.com",
    },
    {
      id: "rajini-samuel",
      author: "Rajini Samuel says ,",
      headline: "“Outstanding Partner for CCAREECG”",
      quote:
        "Working with the team on CCAREECG (TTOOLECG)—our ECG training, simulation, and report-viewing platform built for medical, nursing, and allied health students and professionals aged 16 and up—completely transformed our digital presence and reach.",
      locationAndDomain: "CCAREECG (TTOOLECG) | Medical & Allied Health",
    },
  ] satisfies HeroTestimonial[],
};

export const growthPackagesData = {
  heading: "Streamline Your Business Growth with Our Best SEO Services in India",
  items: [
    {
      id: "seo-ai",
      eyebrow: "SEO PACKAGES (AI-INCLUSIVE)",
      title: "I Want More Leads",
      description:
        "Boost organic traffic, strengthen search visibility, and appear in AI-powered search results with our AI-ready SEO solutions.",
      ctaLabel: "Select Plan",
      href: "/packages/seo",
    },
    {
      id: "ecommerce-seo",
      eyebrow: "ECOMMERCE SEO PACKAGES",
      title: "I Want More Sales",
      description:
        "Elevate your online store with our tailored Ecommerce SEO strategies, crafted to match your unique business needs.",
      ctaLabel: "Select Plan",
      href: "/packages/ecommerce-seo",
    },
    {
      id: "local-seo",
      eyebrow: "LOCAL SEO PACKAGES",
      title: "I Want Local Customers",
      description:
        "Drive targeted local traffic to your business and boost conversions and revenue with our expert local SEO strategies.",
      ctaLabel: "Select Plan",
      href: "/packages/local-seo",
    },
    {
      id: "digital-marketing",
      eyebrow: "DIGITAL MARKETING",
      title: "I Want Complete Growth",
      description:
        "Grow your business, reach more customers, and build a powerful digital presence with our full-funnel SEO, social media, and content marketing plans.",
      ctaLabel: "Select Plan",
      href: "/packages/digital-marketing",
    },
  ] satisfies PackageHighlight[],
};

export const clientsAndStatsData = {
  clientsHeading: "Our Clients",
  clientsCtaLabel: "More Clients",
  clientsCtaHref: "/our-clients",
  clientLogos: [
    "Hni.ae",
    "USACE",
    "Catering of Paris",
    "MedTech Innovations",
    "Results Imagery",
    "Cos Freight",
    "Spiffyclean.com.au",
    "Eileen",
  ],
  stats: [
    { id: "keywords", value: "400K+", label: "Keywords Ranked" },
    { id: "since", value: "Since 2010", label: "Trusted Expertise" },
    { id: "sales", value: "700M+", label: "Sales Generated" },
    { id: "experts", value: "120+", label: "Certified Experts" },
  ] satisfies StatItem[],
};

export const comprehensiveServicesData = {
  heading: "Comprehensive SEO Services Tailored to Meet Your Business Needs",
  subtitle:
    "Ranking By SEO is a reliable and affordable agency that offers result oriented SEO solution using the updated techniques, and search engine guidelines.",
  items: [
    {
      id: "on-page-seo",
      title: "On-Page SEO",
      slug: "/services/on-page-seo",
      iconName: "FileText",
      shortDescription:
        "Ranking By SEO is a leading SEO company in India, offering specialized on-page SEO services focused on content and website structure optimization. We follow a strategic approach to enhance various on-page elements of your website, including user navigation, content quality, and metadata. Our team performs in-depth keyword research and strategically incorporates relevant keywords into website content, meta descriptions, web pages, and image alt attributes to improve search engine rankings. We also follow a detailed on-page SEO checklist to ensure every aspect of your website is properly optimized and aligned with SEO best practices.",
    },
    {
      id: "off-page-seo",
      title: "Off-Page SEO",
      slug: "/services/off-page-seo",
      iconName: "Link2",
      shortDescription:
        "Off-page SEO involves implementing various link-building strategies to increase your website's organic search traffic. At Ranking By SEO, our experts help you acquire quality backlinks from reliable and industry-relevant websites to strengthen your brand's online authority. We integrate multiple link-building methods, including guest posting, business citations, content marketing, and social media promotion, to develop a result-driven off-page SEO strategy. These efforts help attract more organic visitors to your website while improving its visibility and positioning in search engine results.",
    },
    {
      id: "technical-seo",
      title: "Technical SEO",
      slug: "/services/technical-seo",
      iconName: "Settings",
      shortDescription:
        "Technical SEO plays a crucial role in making sure your website is technically efficient and aligned with search engine guidelines. At Ranking By SEO, we enhance your website's technical performance through various optimizations, including page loading speed, SSL/HTTPS configuration, image compression, schema markup implementation, website migration, Core Web Vitals improvement, and much more.",
    },
    {
      id: "ecommerce-seo",
      title: "Ecommerce SEO",
      slug: "/services/ecommerce-seo",
      iconName: "ShoppingBag",
      shortDescription:
        "The Ecommerce market is highly competitive, making SEO an essential part of achieving better returns on your investment. Whether you operate your own Ecommerce website or sell products through popular platforms like Amazon and Etsy, effective SEO helps your store reach the right audience and improve online visibility. As a trusted SEO agency in India, Ranking By SEO offers comprehensive SEO solutions, including traditional website optimization and marketplace-specific SEO services. Our strategies are tailored to your chosen selling platform, helping improve product visibility, attract potential buyers, and increase conversion rates.",
    },
    {
      id: "organic-seo",
      title: "Organic SEO",
      slug: "/services/organic-seo",
      iconName: "TrendingUp",
      shortDescription:
        "At Ranking By SEO, we follow ethical, white-hat SEO techniques to attract genuine organic traffic to your website. Our organic SEO specialists are dedicated to helping businesses grow their online presence and increase website visitors naturally. Our experienced team conducts detailed market research, monitors industry trends, and analyzes audience behavior to develop effective SEO campaigns that improve your website's position in search engine results. We strategically incorporate your targeted keywords into every campaign, making it easier for potential customers searching online to discover your business and connect with your services.",
    },
    {
      id: "local-seo",
      title: "Local SEO",
      slug: "/services/local-seo",
      iconName: "MapPin",
      shortDescription:
        "Local SEO aims to increase your business presence in geographically relevant search results. Our skilled local SEO specialists perform an in-depth assessment of your brand, business objectives, and ideal audience. Using these insights, we develop a tailored optimization strategy to expand your local reach and enhance your visibility on search engines. Our local SEO solutions cover website improvements, Google Business Profile setup and optimization, local directory listings, and other proven methods that make it easier for nearby customers to discover your business."
    },
    {
      id: "seo-consulting",
      title: "SEO Consulting Services",
      slug: "/services/seo-consulting",
      iconName: "Briefcase",
      shortDescription:
        "Local SEO helps your business gain greater exposure in search results relevant to your location. Our dedicated local SEO team carefully analyzes your brand, business objectives, and target customers to understand your market. Based on these findings, we create a strategic SEO plan to strengthen your regional presence and boost search engine rankings. Our local SEO services include website optimization, Google Business Profile configuration, local directory submissions, citation building, and other effective strategies that help potential customers in your area find and choose your business.",
    },
    {
      id: "small-business-seo",
      title: "Small Business SEO",
      slug: "/services/small-business-seo",
      iconName: "Store",
      shortDescription:
        "Local SEO is designed to strengthen your business visibility in searches performed by people within your target locations. Our experienced local SEO professionals evaluate your brand, business goals, and customer preferences to identify growth opportunities. With these insights, we build a result-oriented SEO strategy that expands your local reach and improves your search presence. Our services include on-page website optimization, Google Business Profile management, local directory listings, citation development, and other proven techniques that help nearby audiences discover your business and become potential customers.",
    },
    {
      id: "app-store-seo",
      title: "App Store SEO",
      slug: "/services/app-store-optimization",
      iconName: "Smartphone",
      shortDescription:
        "Our App Store Optimization solutions are designed for individuals and businesses that develop and operate mobile applications. We help improve your app's visibility and discoverability across your targeted app marketplaces. Whether your application is listed on the Apple App Store, Google Play Store, or other popular platforms, our ASO specialists use proven organic optimization techniques to enhance app rankings, attract relevant users, and increase downloads naturally.",
    },
    {
      id: "international-seo",
      title: "International SEO",
      slug: "/services/international-seo",
      iconName: "Globe",
      shortDescription:
        "Ranking By SEO provides international SEO solutions for businesses targeting customers across different countries, regions, and languages worldwide. Our global SEO specialists help your brand establish a strong presence and compete effectively in international markets. We develop customized SEO strategies by considering your target locations, industry sectors, and audience demographics to improve your website's visibility and achieve consistent search engine rankings. Our approach combines search intent analysis, detailed keyword research, and market trend evaluation to connect your business with the right international audience and attract relevant organic traffic.",
    },
    {
      id: "white-label-seo",
      title: "White Label SEO Services",
      slug: "/services/seo-reseller",
      iconName: "Layers",
      shortDescription:
        "As a trusted SEO agency in India, Ranking By SEO is committed to supporting businesses in achieving sustainable growth. We provide white-label SEO solutions for agencies and companies managing SEO projects for their own clients. Our dedicated team works closely with you to understand your business objectives and customize our services according to your specific requirements. Our SEO reseller solutions cover the complete optimization process, including technical SEO, content marketing, website optimization, and local SEO, allowing you to deliver quality services under your brand while expanding your business and increasing revenue.",
    },
    {
      id: "ai-seo",
      title: "AI SEO",
      slug: "/ai-marketing/ai-seo",
      iconName: "Bot",
      featured: true,
      shortDescription:
        "At Ranking By SEO, our experienced AI SEO specialists develop customized optimization strategies powered by artificial intelligence. We provide advanced AI SEO solutions to clients across different industries worldwide, helping businesses improve their visibility in AI-generated search results and summaries across platforms such as ChatGPT, Google AI Overviews, Perplexity, and Gemini. Our experts optimize website content and strengthen your brand's digital presence to improve its chances of being featured in AI-generated responses. We also focus on structured data implementation and brand authority building to enhance your online credibility and visibility across AI-powered search platforms.",
    },
  ] satisfies ServiceItem[],
};

export const whyChooseData = {
  heading: "Why Choose Ranking By SEO in India?",
  subtitle:
    "We are proud to be a preferred destination for SEO solutions across India. Our commitment to continuous improvement inspires us to deliver exceptional service quality and outstanding results that exceed our clients' expectations.",
  pillars: [
    {
      number: "1",
      title: "Award Winning SEO Company In India",
      description:
        "Throughout the years, we have consistently delivered outstanding services to our valued clients. We sincerely appreciate everyone who has placed their confidence in us and supported our journey toward becoming one of the leading SEO agencies in India.",
    },
    {
      number: "2",
      title: "Industry Experience",
      description:
        "With more than ten years of experience serving domestic and international markets, we have built a proven SEO optimization process that drives meaningful results. Our performance-driven strategies, focused on achieving business goals and maximizing ROI, set us apart from other SEO service providers.",
    },
    {
      number: "3",
      title: "Certified SEO Specialists",
      description:
        "Our skilled SEO professionals are well-versed in modern SEO tools, advanced technologies, and proven optimization methods that support your business growth. With extensive experience across numerous SEO campaigns and projects, our team brings the knowledge and expertise needed to deliver reliable results.",
    },
    {
      number: "4",
      title: "24/7 Customer Support",
      description:
        "At Ranking By SEO, we place great importance on delivering excellent customer support. Our team remains available around the clock to assist clients with their questions, address concerns, provide project updates, and offer timely assistance whenever required.",
    },
  ] satisfies WhyChoosePillar[],
};

export const awardsData = {
  heading: "Our Awards and Partnerships",
  subtitle:
    "Since launching in 2010, we have continued to expand our presence and establish ourselves as a trusted digital marketing agency. Over the years, our dedication and consistent performance have earned us numerous awards, positive client reviews, and industry recognition, all of which are highlighted on this page.",
  badges: [
    "Google Partner",
    "Clutch Top SEO Agency",
    "GoodFirms Top Digital Marketing",
    "DesignRush Verified Agency",
    "SiliconIndia Featured",
    "UpCity Certified",
  ],
};

export const clientReviewsData = {
  heading: "What Our Clients Have to Say",
  subtitle:
    "We greatly appreciate our clients' feedback, as it motivates us to continuously enhance our service standards and deliver better results. Take a look at what our satisfied customers have to share about their experiences with our SEO solutions:",
  profiles: [
    { name: "Ellipse Christie", company: "Eileen" },
    { name: "Kyle Nelson", company: "Results Imagery" },
    { name: "Sam Mehdi", company: "Cos Freight" },
    { name: "Jaskaran", company: "Spiffyclean.com.au" },
  ] satisfies ClientProfile[],
  reviews: [
    {
      id: "review-1",
      headline: "Ranking By SEO has done wonders for…",
      quote:
        "Ranking By SEO has played a significant role in helping my new online business grow. The entire team was approachable, knowledgeable, and professional, making every step of the SEO journey easy to understand. Since partnering with them, I have seen a noticeable rise in website traffic, along with improvements in leads and sales. Their efforts have made a real difference to my business, and I would gladly recommend their services to others!",
      rating: "5.0",
    },
    {
      id: "review-2",
      headline: "Guarav, I wanted to personally thank…",
      quote:
        "Gaurav, I would like to sincerely appreciate the outstanding efforts you and your team have made in improving my website's search rankings. Operating in such a competitive industry, I was genuinely impressed by how quickly you managed to achieve remarkable ranking results. Your dedication, expertise, and hard work have truly exceeded my expectations.",
      rating: "5.0",
    },
    {
      id: "review-3",
      headline: "Having worked with a number…",
      quote:
        "After partnering with several SEO agencies in the past, we are happy to have found a team that delivers the results we have been looking for. The consistent communication, regular progress updates, valuable feedback, and measurable improvements have made this collaboration our most rewarding experience so far.",
      rating: "5.0",
    },
    {
      id: "review-4",
      headline: "Ranking By SEO has so far proved…",
      quote:
        "Ranking By SEO has established itself as a reliable SEO partner through its consistent efforts and quality services. We look forward to maintaining this positive professional relationship and continuing our successful collaboration in the years ahead.",
      rating: "5.0",
    },
  ] satisfies DetailedReview[],
};

export const additionalServicesData = {
  heading: "Additional Services We Provide",
  subtitle:
    "Ranking By SEO is a well-recognized SEO agency in India, providing a comprehensive range of inbound and outbound marketing solutions to strengthen your digital presence and expand your online reach. Our key services include:",
  tabs: [
    {
      id: "digital-marketing",
      label: "Digital Marketing",
      paragraphs: [
        "Digital marketing involves promoting your brand, products, and services through various online channels. It covers a wide range of strategies, including SEO, PPC advertising, social media promotion, email campaigns, and more. Our team possesses extensive knowledge of modern digital marketing tools, technologies, and platforms, allowing us to deliver effective solutions that support business growth.",
        "At Ranking By SEO, we have specialized teams with hands-on expertise across multiple digital marketing channels. We develop customized marketing strategies based on your business objectives, specific requirements, and available budget. Our professionals identify promising growth opportunities for your business and leverage the most suitable marketing platforms and techniques to help you reach your target audience and achieve measurable results.",
      ],
      ctaLabel: "Know More",
      href: "/services/digital-marketing",
    },
    {
      id: "ppc",
      label: "Pay Per Click",
      paragraphs: [
        "We integrate organic SEO strategies with paid advertising solutions to accelerate your business growth. Depending on your available budget, our team researches, plans, and creates a result-oriented PPC campaign designed to reach your ideal customers. Many businesses struggle with managing their paid advertising campaigns effectively, which often leads to unnecessary spending and costs exceeding their planned budgets.",
        "At Ranking By SEO, we help businesses with limited advertising budgets develop well-planned PPC campaigns that maximize performance and deliver meaningful outcomes. Our specialists perform detailed keyword research and analyze user search intent to identify relevant search terms for your advertisements. This strategic approach helps attract qualified prospects, optimize ad spending, and generate better campaign results.",
      ],
      ctaLabel: "Know More",
      href: "/services/ppc-management",
    },
    {
      id: "social-media",
      label: "Social Media Marketing",
      paragraphs: [
        "At Ranking By SEO, we leverage popular social media platforms and engaging content formats to strengthen your brand's digital presence. Our team creates impactful social media campaigns that generate audience interest, increase brand awareness, and build a positive reputation for your business across multiple online channels.",
        "We help establish and enhance your brand's presence across popular social networking platforms, including Facebook, Instagram, TikTok, LinkedIn, and others. Our social media specialists also create and manage targeted paid advertising campaigns to attract more potential customers, increase audience engagement, and drive additional traffic to your website.",
      ],
      ctaLabel: "Know More",
      href: "/services/social-media-marketing",
    },
    {
      id: "link-building",
      label: "Link Building",
      paragraphs: [
        "Link building plays a vital role in improving your website's search engine performance. It involves earning valuable backlinks from reputable websites within your industry, helping strengthen your domain authority and improve organic rankings. At Ranking By SEO, we follow a structured link-building process designed to secure quality backlinks from trustworthy and authoritative domains.",
        "Our team follows ethical, white-hat link-building practices by connecting with websites that are relevant to your business niche. We carefully evaluate potential linking domains using important quality metrics to identify the most suitable opportunities. Once the selection process is complete, we approach relevant website owners with personalized link-building proposals that create mutual value while supporting our clients' SEO objectives.",
      ],
      ctaLabel: "Know More",
      href: "/services/link-building",
    },
    {
      id: "guest-posting",
      label: "Guest Posting",
      paragraphs: [
        "Ranking By SEO provides professional guest posting solutions designed to strengthen your website's backlink profile and improve its online authority. We maintain an extensive network of websites across various industries, allowing us to provide multiple relevant publishing opportunities that align with your business niche.",
        "Our guest posting services cover every stage of the process, from identifying suitable websites to keyword research and creating engaging, SEO-friendly content. Our dedicated team focuses on developing valuable articles that help increase organic visibility and generate referral traffic. We carefully evaluate publishing websites based on domain authority (DA), domain rating (DR), relevance, and overall quality to ensure that your backlinks come from credible sources.",
        "Client satisfaction remains at the heart of everything we do. We prioritize quality, relevance, and ethical publishing practices when selecting guest posting opportunities. Our industry experience and established publisher relationships enable us to deliver reliable guest posting solutions that support your long-term SEO goals.",
      ],
      ctaLabel: "Know More",
      href: "/services/guest-blogging",
    },
    {
      id: "reputation-management",
      label: "Reputation Management",
      paragraphs: [
        "Our experienced team follows a customer-focused approach to managing and strengthening your brand's online reputation. We regularly assess your business's market presence, public perception, and overall reputation across various digital platforms to identify areas that require attention.",
        "We take a proactive approach to improving your brand's visibility and credibility by making effective use of available online channels. Our specialists implement proven reputation management strategies, including encouraging authentic customer reviews, publishing SEO-optimized press releases, and promoting positive brand content. We also help businesses address reputation challenges by responding professionally to negative feedback, misleading statements, and unfavorable online reviews.",
        "Beyond improving your brand's image in search engine results, we continuously track its online reputation and digital presence. Whenever we identify potential reputation issues, we evaluate the situation and adjust our marketing strategies accordingly to protect your brand's credibility and support long-term business growth.",
      ],
      ctaLabel: "Know More",
      href: "/services/reputation-management",
    },
  ] satisfies TabbedService[],
};

export const processData = {
  heading: "Our Process",
  subtitle:
    "The success of an SEO strategy largely depends on how effectively it is implemented. At Ranking By SEO, we follow a well-structured optimization process for every project, ensuring consistent service quality and reliable results across businesses of different sizes and industries.",
  steps: [
    {
      id: "initial-discussion",
      stepNumber: 1,
      tabLabel: "1. Initial Discussion",
      title: "Initial Discussion",
      paragraphs: [
        "Our process begins with an in-depth discussion about your business, its core principles, target audience, objectives, and long-term vision. We believe that achieving meaningful business growth starts with understanding your brand and identifying the specific outcomes you expect from your SEO campaign.",
        "Our specialists carefully examine every important aspect of your business to gain a clear understanding of your requirements. We also discuss your planned SEO budget and the timeframe within which you expect to see improvements. After gathering all the necessary details, we develop a personalized SEO strategy that aligns with your business goals, budget, and expectations.",
      ],
    },
    {
      id: "website-audit",
      stepNumber: 2,
      tabLabel: "2. Website Audit",
      title: "Website Audit",
      paragraphs: [
        "After finalizing the agreement, we begin with a comprehensive website audit to evaluate your site's overall performance, existing search engine positions, and the strengths and weaknesses that can influence our optimization strategy. This assessment allows us to identify improvement opportunities and determine the right steps to strengthen your brand's online visibility.",
        "Our detailed audit examines every major aspect of your website, including on-page SEO, off-page SEO, and technical SEO factors. This thorough evaluation helps us understand your website's current condition and estimate the level of work required to achieve improved search engine rankings. Once the audit is complete, our specialists provide actionable recommendations and professional insights to help enhance your website's performance and improve its position in search engine results pages (SERPs).",
      ],
    },
    {
      id: "competitor-analysis",
      stepNumber: 3,
      tabLabel: "3. Competitor Analysis",
      title: "Competitor Analysis",
      paragraphs: [
        "Competitor research plays an important role in understanding the strategies your business rivals are implementing, along with identifying their strengths and areas where they fall short. These insights help us develop a well-planned SEO approach that allows your business to gain a competitive advantage across your industry.",
        "At Ranking By SEO, we perform detailed competitor assessments by examining your competitors' target audiences, keyword selections, website performance, and overall SEO practices. Our team identifies gaps and untapped opportunities in their optimization strategies that your business can capitalize on through its products and services. This research provides valuable market insights, enabling us to create a focused SEO plan backed by data and designed to deliver sustainable results.",
      ],
    },
    {
      id: "keyword-research",
      stepNumber: 4,
      tabLabel: "4. Keyword Research",
      title: "Keyword Research",
      paragraphs: [
        "During this stage, we prepare a comprehensive collection of relevant keywords, covering both short-tail and long-tail search terms that align with your SEO objectives. By using advanced keyword research tools and proven techniques, we identify valuable search queries with strong search demand and achievable competition levels to improve your chances of gaining better search rankings.",
        "Our keyword research process considers your business industry, target audience, market trends, and user search intent. Our specialists identify high-potential and conversion-focused keywords that can be incorporated into your organic SEO strategy, helping your website reach relevant audiences, attract qualified visitors, and strengthen its visibility in search engine results.",
      ],
    },
    {
      id: "strategy-planning",
      stepNumber: 5,
      tabLabel: "5. Strategy Planning",
      title: "Strategy Planning",
      paragraphs: [
        "Once we have collected all the essential insights through website audits, keyword research, and competitor evaluations, we create a customized SEO roadmap designed to achieve your business objectives. Our strategic plan covers key areas such as on-page optimization, quality link acquisition, technical SEO improvements, and other essential optimization activities.",
        "Depending on your business goals and specific requirements, we can also incorporate additional strategies involving content marketing, social media promotion, and influencer collaborations alongside your core SEO campaign. We document the complete optimization roadmap for both our internal team and clients, ensuring everyone understands the planned activities, execution stages, and expected progress throughout the project.",
      ],
    },
    {
      id: "team-client-alignment",
      stepNumber: 6,
      tabLabel: "6. Team-Client Alignment",
      title: "Team-Client Alignment",
      paragraphs: [
        "Maintaining strong coordination between our team and clients is essential to ensuring that everyone involved in a project shares the same understanding and objectives. Our SEO managers stay in regular contact with clients, providing timely updates on campaign performance, completed activities, strategic adjustments, and important search engine algorithm changes.",
        "The main purpose of our team-client coordination process is to establish clear communication and maintain a smooth working relationship throughout the project. We focus on building long-term partnerships founded on trust, transparency, and mutual understanding. Our team makes every effort to keep clients informed, address their concerns, and ensure seamless collaboration between everyone involved in the SEO campaign.",
      ],
    },
    {
      id: "resource-implementation",
      stepNumber: 7,
      tabLabel: "7. Resource Implementation",
      title: "Resource Implementation",
      paragraphs: [
        "We believe that effective resource management plays a vital role in our success. Our well-established resource allocation process ensures that you receive high-quality services within the expected timelines. We achieve this by assigning specific SEO activities to dedicated teams, each guided by an experienced SEO manager.",
        "The SEO manager is responsible for overseeing the execution of the SEO strategy while maintaining high-quality standards throughout every stage. We prepare a detailed timeline of SEO activities and plan the campaign accordingly, ensuring that every team member clearly understands their responsibilities while implementing the search engine optimization strategy for your business.",
      ],
    },
    {
      id: "seo-implementation",
      stepNumber: 8,
      tabLabel: "8. SEO Implementation",
      title: "SEO Implementation",
      paragraphs: [
        "Once the strategy and resource allocation have been finalized, we move forward with the implementation process. Our team begins executing the planned SEO activities, including on-page SEO, resolving technical issues, technical optimization, off-page SEO, content marketing, backlink analysis, and other essential tasks. We focus on every aspect of SEO to ensure that all key elements are properly implemented.",
        "Throughout the campaign, we monitor progress and conduct thorough quality checks at every stage. We pay close attention to even the smallest optimization details that many agencies often overlook, helping you gain the maximum value from our SEO services. During each phase of implementation, our SEO team leaders regularly review the work to ensure that every task meets our established quality standards.",
      ],
    },
    {
      id: "reporting",
      stepNumber: 9,
      tabLabel: "9. Reporting",
      title: "Reporting",
      paragraphs: [
        "At Ranking By SEO, we prepare weekly and monthly SEO campaign reports that showcase the results achieved for our clients over a specific period. These comprehensive reports provide insights into the progress made, along with the actions required to further enhance campaign performance and growth.",
        "Our SEO reports include performance graphs, key metric evaluations, and the results delivered throughout the month. Consistent reporting helps keep our clients informed and gives them a clearer understanding of how their campaigns are progressing. Our SEO teams are always available to address any questions or concerns clients may have about their website's SEO reports.",
      ],
    },
    {
      id: "outcome-analysis",
      stepNumber: 10,
      tabLabel: "10. Outcome Analysis & Follow-Up",
      title: "Outcome Analysis & Follow-Up",
      paragraphs: [
        "Although organic SEO takes time to deliver results, you may begin to notice meaningful improvements within a few months. As progress becomes visible, we monitor every important aspect of the SEO campaign, including ranking changes, website traffic, leads, conversions, and return on investment (ROI).",
        "A detailed analysis of these outcomes helps us shape long-term SEO strategies and work toward achieving sustainable growth for your business. By evaluating the campaign results, we identify which SEO activities are performing well and which areas need improvement. We then use these insights and previous results to refine our approach and continuously enhance the quality of our services.",
      ],
    },
  ] satisfies ProcessStep[],
};

export const topReasonsData = {
  heading: "Top Reasons to Choose Ranking By SEO India",
  subtitle:
    "Ranking By SEO is a reliable partner for professional search engine optimization services in India. Our SEO experts follow a comprehensive approach to create tailored SEO strategies that help your business achieve its most ambitious objectives. Here are some reasons why you should choose Ranking By SEO for SEO services in India:",
  items: [
    {
      id: "high-quality",
      title: "High-Quality SEO Services",
      description:
        "Ranking By SEO India provides a complete solution for all your search engine optimization requirements. Our SEO professionals are committed to delivering an excellent client experience through high-quality services and dedicated support.",
      iconName: "Award",
    },
    {
      id: "custom-seo",
      title: "Custom SEO Services for Every Business",
      description:
        "Every business has its own target audience, industry, and customer demographics. We carefully evaluate your business requirements and market conditions to develop a customized SEO strategy designed to achieve your goals.",
      iconName: "Sliders",
    },
    {
      id: "up-to-date",
      title: "Up-To-Date SEO Strategies",
      description:
        "The SEO industry is constantly changing. Our experts keep themselves updated with the latest SEO trends, techniques, and algorithm developments to ensure our optimization practices remain aligned with current search engine guidelines.",
      iconName: "RefreshCw",
    },
    {
      id: "communication",
      title: "Clear and Concise Communication",
      description:
        "We focus on building lasting client relationships through transparency, trust, and effective communication. Throughout the execution process, we keep our clients informed about the SEO activities being carried out on their websites.",
      iconName: "MessageSquare",
    },
    {
      id: "cost-effective",
      title: "Cost-Effective Services",
      description:
        "We provide budget-friendly SEO solutions that deliver excellent value for your investment. Our SEO packages come at competitive market prices, helping businesses make the most of their marketing budgets and improve their return on investment.",
      iconName: "BadgeDollarSign",
    },
    {
      id: "result-oriented",
      title: "Result-Oriented Solutions",
      description:
        "We establish a set of key performance indicators (KPIs) as per client preferences. This enables us to stay result-oriented during the SEO research as well as the implementation phases.",
      iconName: "Target",
    },
    {
      id: "data-driven",
      title: "Data-Driven Approach",
      description:
        "We define clear key performance indicators (KPIs) based on each client's expectations and business objectives. These benchmarks help us maintain a results-driven approach during both the SEO research and implementation stages.",
      iconName: "BarChart3",
    },
    {
      id: "comprehensive",
      title: "Comprehensive Services",
      description:
        "As a leading SEO company in India, we provide a wide range of optimization services to meet different business requirements. From on-page and off-page SEO to technical optimization, we manage every stage of the process to provide complete support.",
      iconName: "Layers",
    },
    {
      id: "expert-professionals",
      title: "Expert SEO Professionals",
      description:
        "Our diverse team of certified SEO professionals brings together different skills, knowledge, and industry experience. They work collaboratively to overcome challenges, establish performance benchmarks, and develop effective solutions that support your business growth.",
      iconName: "Users",
    },
    {
      id: "ai-personalisation",
      title: "AI-powered Strategy Personalisation",
      description:
        "Our SEO specialists also leverage advanced AI-driven techniques to create strategies aligned with your specific business objectives. We begin by analyzing real-time user data and the search behavior of potential customers to develop personalized, scalable SEO plans. As your niche market evolves, we continuously refine these strategies to strengthen your online presence and help your business stay competitive.",
      iconName: "Sparkles",
    },
  ] satisfies ReasonItem[],
};

export const caseStudiesData = {
  heading: "Case Studies",
  subtitle:
    "Take a look at the following case studies to see the success we have generated for our clients:",
  seeAllLabel: "See all",
  seeAllHref: "/case-studies",
  items: [
    {
      id: "printing-seo",
      metric: "645%",
      metricLabel: "Website Sales",
      industry: "Printing",
      category: "SEO",
      ctaLabel: "SEE CASE STUDY",
      href: "/case-studies/printing-seo",
    },
    {
      id: "realestate-seo",
      metric: "879%",
      metricLabel: "Website Leads",
      industry: "Property",
      category: "RealEstate SEO",
      ctaLabel: "SEE CASE STUDY",
      href: "/case-studies/real-estate-seo",
    },
    {
      id: "healthcare-seo",
      metric: "569%",
      metricLabel: "Website Sales",
      industry: "Medical & Dental",
      category: "HealthCare SEO",
      ctaLabel: "SEE CASE STUDY",
      href: "/case-studies/healthcare-seo",
    },
  ] satisfies CaseStudyItem[],
};

export const faqData = {
  heading: "Frequently asked questions",
  subtitle:
    "There are queries related to Ranking By SEO India and its services that might come to your mind. As stringent professionals, we are always happy to answer your questions and help clear your doubts in person.",
  categories: [
    {
      id: "about-us",
      label: "About Us",
      items: [
        {
          question: "How can it be beneficial to outsource SEO to India?",
          answer:
            "Outsourcing SEO services to professional SEO companies in India can be beneficial for you in terms of the amount of money that you have to spend. In most cases, you can save up to 70% of your existing investment by outsourcing SEO services to India. Plus, hiring the best SEO company in India such as Ranking By SEO saves you from the hassle of hiring an in-house team, training them, and the resources management.",
        },
        {
          question: "Why Is Ranking By SEO the top choice for SEO Services?",
          answer:
            "Ranking By SEO is the best SEO company in India and we have been serving businesses since 2010. Over the years, we have worked with 5,000+ clients across the world with a success rate of over 90%. Our clientele ranges from small businesses to large-scale enterprises with a presence all over the globe. In the past decade, we have received various awards and most of our client base is generated through referrals, owing to our exceptional quality of services.",
        },
        {
          question: "Has Ranking By SEO worked for my industry before?",
          answer:
            "Ranking By SEO has been the top choice for the best SEO services for well over a decade. We have worked with clients from all mainstream industries during this time. No matter what industry you belong to, we have the experience, tools, and knowledge to develop and implement an SEO strategy that meets your needs. Even if we haven’t worked in your industry before, our team will conduct thorough research into your market and business to create an effective strategy to boost your growth.",
        },
        {
          question: "How have you been rewarded for your SEO services?",
          answer:
            "Ranking By SEO has received many awards and accolades over the years. We have been recognized by popular media houses all over the world. Our company has been mentioned in SiliconIndia, HuffPost, Entrepreneur, Dainik Jagran, Business Standard, The Print, The Week, YourStory, Social Media Today, Simplilearn, and many more.",
        },
      ],
    },
    {
      id: "strategy",
      label: "Strategy We Implement",
      items: [
        {
          question: "Is it possible to implement SEO by yourself?",
          answer:
            "SEO has a long learning curve. Although not impossible, it is difficult for newbies to learn the ins and outs of SEO and to come up with an effective SEO plan that has the highest potential for success. If you don’t want to waste your time, money, and resources on running DIY SEO campaigns, we suggest you hire professional assistance from Ranking By SEO to get your desired results in record time. Hiring the best SEO company in India ensures that you get better search engine rankings and more search traffic without any risks.",
        },
        {
          question: "Why is SEO essential for my business?",
          answer:
            "SEO is not optional anymore for businesses. It is an essential investment that you need to stay ahead of the competition. It is an ongoing process that you need to do to make sure that your competition doesn’t surpass you on search engine result pages. Skilled SEO services enable you to attain and maintain top rankings on search engine result pages for your target market. Although SEO requires a lot of time and effort, it is a sound long-term strategy to ensure continued success for your business.",
        },
        {
          question: "What does your SEO strategy include?",
          answer:
            "There is no hard and fast rule to determine the SEO strategy that you need for your business. It depends on factors such as the competition, current rankings, and the overall SEO performance of your website. We look at these different metrics to devise a personalized SEO strategy that works best for your business.",
        },
        {
          question: "How long does it take for a website to rank on Google?",
          answer:
            "The time requires for a website to rank on Google varies from business to business. It depends on various factors such as the competition and the aggressiveness of your marketing campaign. Still, in most cases, you can expect to see results within 3 to 6 months with our SEO efforts.",
        },
        {
          question:
            "Do you use AI to design personalized SEO marketing strategy plans for brands across industries?",
          answer:
            "We employ AI tools to build personalized SEO marketing plans for various brands across all business types. We combine smart data analysis with human creativity to target the right audience base and boost your sales promptly.",
        },
        {
          question: "How long does it take to see results from AI SEO services?",
          answer:
            "The majority of businesses start seeing measurable improvements in their brand’s or personal AI citations and visibility within 3-6 months. However, the exact timeline depends mainly on your current website authority, your current SEO presence, and the level of competition in your niche market.",
        },
      ],
    },
    {
      id: "fees-privacy",
      label: "Fees and Privacy",
      items: [
        {
          question: "How much do SEO services cost in India?",
          answer:
            "It is hard to give a fixed number for the cost of SEO as it varies from business to business. You can check out our SEO packages to learn more about the costs of different SEO packages in India.",
        },
        {
          question: "Will my website data be shared with third parties?",
          answer:
            "No, your website data will be absolutely safe and confidential with us. As your data is not shared with any third parties, there is no chance of any data breaches or adverse media that can hurt your website’s reputation. As per our policy, we are strictly committed to protecting your data from third parties.",
        },
        {
          question: "Will sharing my personal information be safe with your company?",
          answer:
            "Yes, you can share your personal information with us without worrying more. It’s completely safe with us as we always adhere to our company’s policy of never selling your personal information to anyone. We never disclose your personal information to anyone, until and unless you ask us to do so.",
        },
        {
          question:
            "Does my website’s backend or content management system (CMS) access required?",
          answer:
            "Sometimes, access to your website’s CMS or backend might be required depending upon the varied scope of the SEO services. However, you can trust us with this as any access provided to us will be exclusively used only for SEO-related tasks. Moreover, all the access data and credentials will be handled with utmost care.",
        },
        {
          question: "How long do you retain my SEO data and records?",
          answer:
            "We retain your SEO data and records as long as we will be providing you with our services. We can also keep it with us for as long as we feel it’s necessary to keep this fulfilling the purpose for which we have collected the data. Once the purpose is served, we either anonymize the data or securely dispose of it within certain time periods.",
        },
        {
          question: "Where can I find more information about your privacy policy?",
          answer:
            "If you want to get more detailed information about our privacy policy, then go to our website’s dedicated Privacy Policy page. In case, you still have any specific concerns or questions, feel free to reach out to our customer support team.",
        },
        {
          question: "Does your team sign a non-disclosure agreement?",
          answer:
            "We value the privacy of our clients and we understand the importance of data confidentiality. We have a strict policy in place to protect the rights and information of our clients. Our team members are ready to sign an NDA (Non-Disclosure Agreement) to ensure the safety and security of your data throughout the SEO process.",
        },
      ],
    },
    {
      id: "reports-analysis",
      label: "Reports and Analysis",
      items: [
        {
          question: "How does Ranking by SEO communicate and send work reports?",
          answer:
            "Ranking By SEO has an effective system to streamline communication between the SEO team and the clients. We offer communication across several channels including email, skype, chat, and more. We provide weekly and monthly performance reports to our clients based on their preferences. Also, we are available 24/7 to address client queries and concerns regarding the quality of our services.",
        },
      ],
    },
  ] satisfies FaqCategory[],
};

export const blogPostsData = {
  heading: "Helpful Resources",
  subtitle:
    "Need more advice on how to boost your online presence? Check out some of our blog posts!",
  showMoreLabel: "Show More Posts",
  showMoreHref: "/blog",
  posts: [
    {
      id: "query-fan-out",
      title: "Query Fan-Out Explained: Why One AI Search Question Can Trigger Multiple Searches",
      date: "December 10, 2026",
      excerpt:
        "Is your content focused on one keyword while AI search engines ask multiple questions? Search...",
      ctaLabel: "Read full article",
      href: "/blog/query-fan-out-explained",
    },
    {
      id: "claude-skills-ppc",
      title: "10 Claude Skills for PPC Marketers to Improve Campaign Performance",
      date: "November 30, 2026",
      excerpt:
        "Are you managing pay-per-click (PPC) campaigns manually by yourself and not getting the results you...",
      ctaLabel: "Read full article",
      href: "/blog/claude-skills-for-ppc-marketers",
    },
    {
      id: "monitor-brand-ai-search",
      title:
        "How to Monitor Your Brand in AI Search: A Step-by-Step Guide for ChatGPT, Perplexity & Copilot",
      date: "November 19, 2026",
      excerpt:
        "Do AI engines like ChatGPT, Perplexity & Copilot mention your brand? If not, then you’re...",
      ctaLabel: "Read full article",
      href: "/blog/monitor-brand-in-ai-search",
    },
  ] satisfies BlogPostItem[],
};

export const quoteFormData = {
  leftHeading: "An Award Wining Company",
  leftSubtitle:
    "Please share your contact details and website URL for a detailed marketing analysis of your business.",
  formHeading: "Request A Quote",
  serviceOptions: [
    "SEO",
    "PPC",
    "Social Media",
    "Local SEO",
    "eCommerce Marketing",
    "Digital Marketing",
    "Other",
  ],
  submitLabel: "Submit",
  bottomBannerHeading: "Want More Leads or Sales ?",
  bottomSubmitLabel: "Submit",
};
