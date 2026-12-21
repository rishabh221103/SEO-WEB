import type { Metadata } from "next";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface ServiceHeroData {
  h1: string;
  intro: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  formTitle: string;
}

export interface ServiceFeatureCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ServiceGridItem {
  id: string;
  title: string;
  description: string;
  imageSrc?: string;
  iconName: string;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export interface ServiceTestimonial {
  id: string;
  quote: string;
  name: string;
  company: string;
  photoSrc: string;
}

export interface AccordionItemData {
  id: string;
  title: string;
  paragraphs: string[];
}

export interface ServiceAccordionGroup {
  id: string;
  heading: string;
  intro: string;
  columns?: 1 | 2;
  items: AccordionItemData[];
}

export interface ServiceCaseStudy {
  id: string;
  metric: string;
  metricLabel: string;
  industry: string;
  serviceTag: string;
  logoSrc?: string;
  ctaLabel: string;
  href: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceBlogPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  imageSrc: string;
  ctaLabel: string;
  href: string;
}

export interface ServicePageContent {
  slug: string;
  canonicalPath: string;
  metadata: Metadata;
  breadcrumb: BreadcrumbItem[];
  hero: ServiceHeroData;
  featuredOn: {
    headingPrefix: string;
    headingHighlight: string;
    logos: { name: string; src?: string; variant?: string }[];
  };
  threeFeatures: {
    heading: string;
    items: ServiceFeatureCard[];
  };
  clients: {
    heading: string;
    logos: { name: string; src: string }[];
  };
  stats: {
    id: string;
    value: number;
    prefix?: string;
    suffix?: string;
    label: string;
    iconSrc: string;
  }[];
  featuresGrid: {
    heading: string;
    intro: string;
    items: ServiceGridItem[];
  };
  whyChooseUs: {
    heading: string;
    intro: string;
    items: WhyChooseItem[];
    imageSrc: string;
    imageAlt: string;
  };
  awards: {
    heading: string;
    intro: string;
    badges: { name: string; label: string }[];
  };
  testimonials: {
    heading: string;
    intro: string;
    items: ServiceTestimonial[];
  };
  accordions: ServiceAccordionGroup[];
  caseStudies: {
    heading: string;
    seeAllLabel: string;
    seeAllHref: string;
    items: ServiceCaseStudy[];
  };
  faq: {
    heading: string;
    intro: string;
    items: ServiceFaqItem[];
  };
  blogSection: {
    heading: string;
    subtitle: string;
    viewMoreLabel: string;
    viewMoreHref: string;
    posts: ServiceBlogPost[];
  };
}
