import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  BarChart3,
  Calendar,
  Check,
  Share2,
} from "lucide-react";
import { Button, Container, SectionHeading } from "@/components/ui";
import { Accordion } from "@/components/sections/service/Accordion";
import { Breadcrumb } from "@/components/sections/service/Breadcrumb";
import { FloatingLeadWidgets } from "@/components/sections/service/FloatingLeadWidgets";
import { JsonLd } from "@/components/seo/JsonLd";
import type { SocialMediaDetailData } from "@/data/packages/socialMediaDetails";

export function SocialMediaDetailTemplate({
  data,
}: {
  data: SocialMediaDetailData;
}) {
  const {
    overview,
    includedServices,
    monthlyDeliverables,
    planningAndPublishing,
    reportingAndAnalytics,
    importantConditions,
    faq,
    cta,
  } = data;

  const faqEntries = faq.map((item, idx) => ({
    id: `smm-detail-faq-${idx}`,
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
              href="/packages/social-media"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-accent"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Packages</span>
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

            {/* Platforms Covered Card */}
            <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-card lg:col-span-5">
              <div className="flex items-center gap-2.5 border-b border-border-subtle pb-3">
                <Share2 className="h-5 w-5 text-brand-primary" />
                <h2 className="font-heading text-lg font-bold text-brand-navy">
                  Platforms Covered
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5">
                {overview.platformsCovered.map((platform) => (
                  <li
                    key={platform}
                    className="flex items-center gap-2.5 text-sm font-medium text-brand-navy"
                  >
                    <Check className="h-4 w-4 shrink-0 text-brand-success" />
                    <span>{platform}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Monthly Content Deliverables */}
      <section className="bg-[#f6f7f7] py-14 lg:py-16">
        <Container>
          <SectionHeading
            title="Monthly Content Deliverables"
            subtitle="Consistent creative output produced and published every month."
            align="center"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {monthlyDeliverables.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border-subtle bg-surface-slate p-6 shadow-card"
              >
                <span className="font-heading text-2xl font-extrabold text-brand-accent">
                  {item.quantity}
                </span>
                <h3 className="mt-1 font-heading text-lg font-bold text-brand-navy">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Complete List of Included Services */}
      <section className="bg-surface-slate py-14 lg:py-16">
        <Container>
          <SectionHeading
            title="Complete List of Included Services"
            subtitle={`Everything included in ${overview.title}.`}
            align="center"
          />

          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            {includedServices.map((service) => (
              <div
                key={service}
                className="flex items-start gap-3 rounded-xl border border-border-subtle bg-white p-4 shadow-card"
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

      {/* 4. Content Planning and Publishing Details */}
      <section className="bg-[#f6f7f7] py-14 lg:py-16">
        <Container>
          <div className="flex items-center gap-3 border-b border-border-subtle pb-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
              <Calendar className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
                Content Planning and Publishing Details
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                How your monthly calendar, copywriting, and engagement are managed.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {planningAndPublishing.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border-subtle bg-surface-slate p-6"
              >
                <h3 className="font-heading text-base font-bold text-brand-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Reporting and Analytics Details */}
      <section className="bg-surface-slate py-14 lg:py-16">
        <Container>
          <div className="flex items-center gap-3 border-b border-border-subtle pb-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
              <BarChart3 className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
                Reporting and Analytics
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                Transparent monthly visibility into your organic social media performance.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {reportingAndAnalytics.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border-subtle bg-white p-6 shadow-card"
              >
                <h3 className="font-heading text-base font-bold text-brand-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Important Service Conditions */}
      <section className="bg-[#f6f7f7] py-14 lg:py-16">
        <Container>
          <SectionHeading
            title="Important Service Conditions"
            subtitle="Clear scope for organic social media management."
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

      {/* 7. Frequently Asked Questions */}
      <section className="bg-surface-slate py-14 lg:py-16">
        <Container>
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle={`Common questions about ${overview.title}.`}
            align="center"
          />

          <div className="mx-auto mt-10 max-w-4xl">
            <Accordion entries={faqEntries} idPrefix={`smm-${data.slug}-faq`} />
          </div>
        </Container>
      </section>

      {/* 8. Get Started / Contact Us CTA */}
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
            <Button
              href="/packages/social-media"
              variant="secondary"
              size="lg"
            >
              Back to Packages
            </Button>
          </div>
        </Container>
      </section>

      <FloatingLeadWidgets />
    </>
  );
}
