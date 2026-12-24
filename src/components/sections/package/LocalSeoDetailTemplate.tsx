import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  BarChart3,
  Check,
  Code2,
  MapPin,
  Search,
  Store,
} from "lucide-react";
import { Button, Container, SectionHeading } from "@/components/ui";
import { Accordion } from "@/components/sections/service/Accordion";
import { Breadcrumb } from "@/components/sections/service/Breadcrumb";
import { FloatingLeadWidgets } from "@/components/sections/service/FloatingLeadWidgets";
import { JsonLd } from "@/components/seo/JsonLd";
import type {
  LocalSeoDetailData,
  LocalSeoSectionBlock,
} from "@/data/packages/localSeoDetails";

function LocalSeoSectionGrid({
  section,
  bgClass,
  icon,
}: {
  section: LocalSeoSectionBlock;
  bgClass: "bg-white" | "bg-surface-slate";
  icon: React.ReactNode;
}) {
  return (
    <section id={section.id} className={`${bgClass} py-14 lg:py-16`}>
      <Container>
        <div className="flex items-start gap-3 border-b border-border-subtle pb-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
            {icon}
          </span>
          <div>
            <h2 className="font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
              {section.title}
            </h2>
            {section.subtitle && (
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-text-muted sm:text-base">
                {section.subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {section.items.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border-subtle bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <div className="flex items-start gap-2.5">
                <Check className="mt-1 h-4 w-4 shrink-0 text-brand-success" />
                <div>
                  <h3 className="font-heading text-base font-bold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function LocalSeoDetailTemplate({
  data,
}: {
  data: LocalSeoDetailData;
}) {
  const {
    overview,
    includedServices,
    gbpSection,
    keywordSection,
    onPageTechnicalSection,
    citationsNapSection,
    trackingReportingSection,
    importantConditions,
    faq,
    cta,
  } = data;

  const faqEntries = faq.map((item, idx) => ({
    id: `local-seo-detail-faq-${idx}`,
    title: item.question,
    paragraphs: [item.answer],
  }));

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqJsonLd} />

      {/* 1. Package Overview & Price */}
      <section className="bg-surface-slate py-12 lg:py-16">
        <Container>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Breadcrumb
              items={data.breadcrumb}
              currentPath={data.canonicalPath}
            />
            <Link
              href="/packages/local-seo"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-accent"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Local SEO Packages</span>
            </Link>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                  {overview.packageLabel}
                </span>
                {overview.badge && (
                  <span className="rounded bg-brand-accent px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                    {overview.badge}
                  </span>
                )}
              </div>

              <h1 className="mt-2 font-heading text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
                {overview.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-baseline gap-2">
                {overview.pricePrefix && (
                  <span className="text-sm font-semibold uppercase tracking-wider text-brand-primary">
                    {overview.pricePrefix}
                  </span>
                )}
                <span className="font-heading text-3xl font-extrabold text-brand-navy">
                  {overview.price}
                </span>
                <span className="text-base font-medium text-text-muted">
                  {overview.billingCycle}
                </span>
              </div>

              <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
                {overview.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={cta.primaryHref} variant="primary" size="lg">
                  {cta.primaryLabel}
                </Button>
                <Button href={cta.secondaryHref} variant="outline" size="lg">
                  {cta.secondaryLabel}
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-card lg:col-span-5">
              <h2 className="font-heading text-lg font-bold text-brand-navy">
                Package Overview
              </h2>
              <p className="mt-1 text-xs text-text-muted">
                Core Local SEO highlights in {overview.title}
              </p>
              <ul className="mt-4 space-y-3 border-t border-border-subtle pt-4">
                {overview.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-brand-navy"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-success" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Complete List of Included Local SEO Services */}
      <section className="bg-[#f6f7f7] py-14 lg:py-16">
        <Container>
          <SectionHeading
            title="Included Local SEO Services"
            subtitle={`Complete list of deliverables in ${overview.title}.`}
            align="center"
          />

          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            {includedServices.map((service) => (
              <div
                key={service}
                className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface-slate p-4"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-success" />
                <span className="text-sm font-medium text-brand-navy">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Google Business Profile Services */}
      <LocalSeoSectionGrid
        section={gbpSection}
        bgClass="bg-surface-slate"
        icon={<Store className="h-5 w-5" />}
      />

      {/* 4. Local Keyword Research */}
      <LocalSeoSectionGrid
        section={keywordSection}
        bgClass="bg-surface-slate"
        icon={<Search className="h-5 w-5" />}
      />

      {/* 5. On-Page and Technical SEO */}
      <LocalSeoSectionGrid
        section={onPageTechnicalSection}
        bgClass="bg-surface-slate"
        icon={<Code2 className="h-5 w-5" />}
      />

      {/* 6. Local Citations and NAP Optimization */}
      <LocalSeoSectionGrid
        section={citationsNapSection}
        bgClass="bg-surface-slate"
        icon={<MapPin className="h-5 w-5" />}
      />

      {/* 7. Local Ranking and Performance Tracking */}
      <LocalSeoSectionGrid
        section={trackingReportingSection}
        bgClass="bg-surface-slate"
        icon={<BarChart3 className="h-5 w-5" />}
      />

      {/* 8. Important Conditions */}
      <section className="bg-[#f6f7f7] py-14 lg:py-16">
        <Container>
          <SectionHeading
            title="Important Conditions"
            subtitle="Clear scope and Google Business Profile policy expectations."
            align="center"
          />

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-2">
            {importantConditions.map((condition, idx) => (
              <div
                key={condition}
                className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface-slate p-5"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
                <p className="text-sm leading-relaxed text-brand-navy">
                  <span className="font-semibold">{idx + 1}. </span>
                  {condition}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. Frequently Asked Questions */}
      <section className="bg-surface-slate py-14 lg:py-16">
        <Container>
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle={`Common questions about ${overview.title}.`}
            align="center"
          />

          <div className="mx-auto mt-10 max-w-4xl">
            <Accordion
              entries={faqEntries}
              idPrefix={`local-seo-${data.slug}-faq`}
            />
          </div>
        </Container>
      </section>

      {/* 10. Get Started / Contact Us CTA */}
      <section className="bg-brand-navy py-14 text-center text-white lg:py-16">
        <Container className="max-w-3xl">
          <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
            {cta.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {cta.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={cta.primaryHref} variant="primary" size="lg">
              {cta.primaryLabel}
            </Button>
            <Button href={cta.secondaryHref} variant="outline" size="lg">
              {cta.secondaryLabel}
            </Button>
            <Button href="/packages/local-seo" variant="secondary" size="lg">
              Back to Local SEO Packages
            </Button>
          </div>
        </Container>
      </section>

      <FloatingLeadWidgets />
    </>
  );
}
