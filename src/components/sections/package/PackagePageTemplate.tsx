import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { Breadcrumb } from "@/components/sections/service/Breadcrumb";
import { ProposalForm } from "@/components/sections/service/ProposalForm";
import { FeaturedOnStrip } from "@/components/sections/service/FeaturedOnStrip";
import { ClientLogoMarquee } from "@/components/sections/service/ClientLogoMarquee";
import { StatsCounter } from "@/components/sections/service/StatsCounter";
import { WhyChooseUs } from "@/components/sections/service/WhyChooseUs";
import { AwardsRow } from "@/components/sections/service/AwardsRow";
import { TestimonialSlider } from "@/components/sections/service/TestimonialSlider";
import { ServiceFaqSection } from "@/components/sections/service/ServiceFaqSection";
import { ServiceBlogSection } from "@/components/sections/service/ServiceBlogSection";
import { FloatingLeadWidgets } from "@/components/sections/service/FloatingLeadWidgets";
import type {
  BreadcrumbItem,
  ServiceBlogPost,
  ServiceFaqItem,
  ServiceTestimonial,
  WhyChooseItem,
} from "@/types";

export interface PackagePlanTier {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  billingCycle: string;
  badge?: string;
  highlighted?: boolean;
  keywordsLimit: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface PackageDeliverableRow {
  feature: string;
  values: (boolean | string)[];
}

export interface PackageDeliverableCategory {
  id: string;
  title: string;
  rows: PackageDeliverableRow[];
}

export interface PackagePageData {
  canonicalPath: string;
  metadata: Metadata;
  breadcrumb: BreadcrumbItem[];
  hero: {
    h1: string;
    intro: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    formTitle: string;
  };
  featuredOn: {
    headingPrefix: string;
    headingHighlight: string;
    logos: { name: string; src?: string; variant?: string }[];
  };
  plansSection: {
    heading: string;
    intro: string;
    tableColumnTitle?: string;
    tiers: PackagePlanTier[];
    categories?: PackageDeliverableCategory[];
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

export function PackagePageTemplate({ data }: { data: PackagePageData }) {
  const columnSpan = data.plansSection.tiers.length + 1;

  return (
    <>
      <section className="bg-surface-slate py-10 lg:py-14">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Breadcrumb
                items={data.breadcrumb}
                currentPath={data.canonicalPath}
              />
              <h1 className="font-heading text-3xl font-bold leading-tight text-brand-navy sm:text-4xl lg:text-[42px]">
                {data.hero.h1}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-text-muted sm:text-[17px]">
                {data.hero.intro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={data.hero.primaryCta.href}
                  className="inline-flex items-center justify-center rounded-md border border-brand-navy bg-white px-6 py-3 font-heading text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                >
                  {data.hero.primaryCta.label}
                </a>
                <Link
                  href={data.hero.secondaryCta.href}
                  className="inline-flex items-center justify-center rounded-md bg-brand-accent px-6 py-3 font-heading text-sm font-semibold text-white shadow-cta transition-colors hover:bg-brand-accent-hover"
                >
                  {data.hero.secondaryCta.label}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ProposalForm title={data.hero.formTitle} />
            </div>
          </div>
        </Container>
      </section>

      <FeaturedOnStrip
        headingPrefix={data.featuredOn.headingPrefix}
        headingHighlight={data.featuredOn.headingHighlight}
        logos={data.featuredOn.logos}
      />

      <section id="packages-table" className="bg-surface-muted py-14 lg:py-16">
        <Container>
          <SectionHeading
            title={data.plansSection.heading}
            subtitle={data.plansSection.intro}
            align="center"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.plansSection.tiers.map((tier) => (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-xl border bg-white p-6 shadow-card transition-all ${
                  tier.highlighted
                    ? "border-brand-accent ring-2 ring-brand-accent/20"
                    : "border-border-subtle"
                }`}
              >
                {tier.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-accent px-3 py-0.5 font-heading text-xs font-semibold uppercase tracking-wide text-white">
                    {tier.badge}
                  </span>
                )}
                <div>
                  <h3 className="font-heading text-xl font-bold text-brand-navy">
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">{tier.subtitle}</p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="font-heading text-3xl font-bold text-brand-navy">
                      {tier.price}
                    </span>
                    <span className="text-sm text-text-muted">
                      {tier.billingCycle}
                    </span>
                  </div>
                  <p className="mt-2 inline-block rounded bg-surface-slate px-2.5 py-1 text-xs font-semibold text-brand-navy">
                    {tier.keywordsLimit}
                  </p>
                </div>

                <a
                  href={tier.ctaHref}
                  className={`mt-6 inline-flex w-full items-center justify-center rounded-md px-4 py-2.5 font-heading text-sm font-semibold transition-colors ${
                    tier.highlighted
                      ? "bg-brand-accent text-white hover:bg-brand-accent-hover"
                      : "bg-brand-navy text-white hover:bg-brand-accent"
                  }`}
                >
                  {tier.ctaLabel}
                </a>
              </div>
            ))}
          </div>

          {data.plansSection.categories && data.plansSection.categories.length > 0 && (
            <div className="mt-12 overflow-x-auto rounded-xl border border-border-subtle bg-white shadow-card">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border-subtle bg-brand-navy text-white">
                    <th className="px-5 py-4 font-heading text-sm font-semibold">
                      {data.plansSection.tableColumnTitle ?? "Package Deliverables"}
                    </th>
                    {data.plansSection.tiers.map((tier) => (
                      <th
                        key={tier.id}
                        className="px-4 py-4 text-center font-heading text-sm font-semibold"
                      >
                        <div>{tier.name}</div>
                        <div className="mt-0.5 text-xs font-normal text-white/80">
                          {tier.price} {tier.billingCycle}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.plansSection.categories.map((category) => (
                    <Fragment key={category.id}>
                      <tr className="border-b border-border-subtle bg-surface-slate">
                        <td
                          colSpan={columnSpan}
                          className="px-5 py-3 font-heading text-sm font-bold text-brand-navy"
                        >
                          {category.title}
                        </td>
                      </tr>
                      {category.rows.map((row) => (
                        <tr
                          key={`${category.id}-${row.feature}`}
                          className="border-b border-border-subtle/70 transition-colors hover:bg-surface-slate/40"
                        >
                          <td className="px-5 py-3.5 text-sm text-brand-navy">
                            {row.feature}
                          </td>
                          {row.values.map((val, idx) => (
                            <td
                              key={idx}
                              className="px-4 py-3.5 text-center text-sm text-text-muted"
                            >
                              {typeof val === "boolean" ? (
                                val ? (
                                  <Check
                                    className="mx-auto h-5 w-5 text-brand-success"
                                    aria-label="Included"
                                  />
                                ) : (
                                  <Minus
                                    className="mx-auto h-4 w-4 text-text-muted/50"
                                    aria-label="Not included"
                                  />
                                )
                              ) : (
                                <span className="font-medium text-brand-navy">
                                  {val}
                                </span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Container>
      </section>

      <ClientLogoMarquee
        heading={data.clients.heading}
        logos={data.clients.logos}
      />

      <StatsCounter stats={data.stats} />

      <WhyChooseUs
        heading={data.whyChooseUs.heading}
        intro={data.whyChooseUs.intro}
        items={data.whyChooseUs.items}
        imageSrc={data.whyChooseUs.imageSrc}
        imageAlt={data.whyChooseUs.imageAlt}
      />

      <AwardsRow
        heading={data.awards.heading}
        intro={data.awards.intro}
        badges={data.awards.badges}
      />

      <TestimonialSlider
        heading={data.testimonials.heading}
        intro={data.testimonials.intro}
        items={data.testimonials.items}
      />

      <ServiceFaqSection
        heading={data.faq.heading}
        intro={data.faq.intro}
        items={data.faq.items}
      />

      <ServiceBlogSection
        heading={data.blogSection.heading}
        subtitle={data.blogSection.subtitle}
        viewMoreLabel={data.blogSection.viewMoreLabel}
        viewMoreHref={data.blogSection.viewMoreHref}
        posts={data.blogSection.posts}
      />

      <FloatingLeadWidgets />
    </>
  );
}
