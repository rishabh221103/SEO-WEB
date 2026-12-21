export interface SocialLink {
  platform: "linkedin" | "twitter" | "facebook" | "instagram" | "youtube";
  label: string;
  href: string;
}

export interface OfficeLocation {
  id: string;
  title: string;
  addressLines: string[];
}

export interface ContactInfo {
  phone: string;
  phoneHref: string;
  usaPhone: string;
  usaPhoneHref: string;
  email: string;
  emailHref: string;
  address: string;
  hours: string;
  parentCompany: string;
  hrContacts: {
    region: string;
    phone: string;
    email?: string;
  }[];
  offices: OfficeLocation[];
}

export interface SiteCTA {
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  foundedYear: number;
  copyrightText: string;
  fraudNotice: string;
  contact: ContactInfo;
  cta: SiteCTA;
  socialLinks: SocialLink[];
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  description?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  iconName: string;
  featured?: boolean;
}

export interface PackageTier {
  id: string;
  name: string;
  slug: string;
  priceLabel: string;
  billingCycle: string;
  description: string;
  features: string[];
  popular?: boolean;
  ctaLabel: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  companyName: string;
  rating: number;
  resultMetric?: string;
}

export interface HeroTestimonial {
  id: string;
  author: string;
  headline: string;
  quote: string;
  locationAndDomain: string;
}

export interface PackageHighlight {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export interface WhyChoosePillar {
  number: string;
  title: string;
  description: string;
}

export interface ClientProfile {
  name: string;
  company: string;
}

export interface DetailedReview {
  id: string;
  headline: string;
  quote: string;
  rating: string;
}

export interface TabbedService {
  id: string;
  label: string;
  paragraphs: string[];
  ctaLabel: string;
  href: string;
}

export interface ProcessStep {
  id: string;
  stepNumber: number;
  tabLabel: string;
  title: string;
  paragraphs: string[];
}

export interface ReasonItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface CaseStudyItem {
  id: string;
  metric: string;
  metricLabel: string;
  industry: string;
  category: string;
  ctaLabel: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  label: string;
  items: FaqItem[];
}

export interface BlogPostItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  ctaLabel: string;
  href: string;
}
