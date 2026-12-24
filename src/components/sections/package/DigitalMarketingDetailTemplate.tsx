import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  BarChart3,
  Check,
  FileText,
  Headphones,
  Megaphone,
  Search,
  Share2,
  Sparkles,
} from "lucide-react";
import { Button, Container, SectionHeading } from "@/components/ui";
import { Accordion } from "@/components/sections/service/Accordion";
import { Breadcrumb } from "@/components/sections/service/Breadcrumb";
import { FloatingLeadWidgets } from "@/components/sections/service/FloatingLeadWidgets";
import { JsonLd } from "@/components/seo/JsonLd";
import type {
  DigitalMarketingDetailData,
  DmDetailSection,
} from "@/data/packages/digitalMarketingDetails";

function DmSectionGrid({
  section,
  bgClass,
  icon,
}: {
  section: DmDetailSection;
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
            {section.platforms && section.platforms.length > 0 && (
              <p className="mt-1 text-sm font-semibold text-brand-accent">
                Platforms: {section.platforms.join(" • ")}
              </p>
            )}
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

export function DigitalMarketingDetailTemplate({
  data,
}: {
  data: DigitalMarketingDetailData;
}) {
  const {
    overview,
    seoSection,
    smmSection,
    contentSection,
    advertisingSection,
    monthlyDeliverables,
    reportingSection,
    supportSection,
    additionalServices,
    importantNotes,
    faq,
    cta,
  } = data;

  const faqEntries = faq.map((item, idx) => ({
    id: `dm-detail-faq-${idx}`,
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

      {/* 1. Package Overview Hero */}
      <section className="bg-surface-slate py-12 lg:py-16">
        <Container>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Breadcrumb
              items={data.breadcrumb}
              currentPath={data.canonicalPath}
            />
            <Link
              href="/packages/digital-marketing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-accent"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Digital Marketing Packages</span>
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
              {overview.priceNote && (
                <p className="mt-1 text-xs font-medium text-text-muted">
                  {overview.priceNote}
                </p>
              )}

              <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
                {overview.description}
              </p>

              <p className="mt-3 text-sm text-brand-navy">
                <span className="font-semibold">Target Audience: </span>
                {overview.targetAudience}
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
                Core monthly highlights in {overview.title}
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

      {/* 2. Complete SEO Services */}
      <DmSectionGrid
        section={seoSection}
        bgClass="bg-surface-slate"
        icon={<Search className="h-5 w-5" />}
      />

      {/* 3. Complete Social Media Marketing Services */}
      <DmSectionGrid
        section={smmSection}
        bgClass="bg-surface-slate"
        icon={<Share2 className="h-5 w-5" />}
      />

      {/* 4. Content Marketing */}
      <DmSectionGrid
        section={contentSection}
        bgClass="bg-surface-slate"
        icon={<FileText className="h-5 w-5" />}
      />

      {/* 5. Paid Advertising (where applicable - Custom Google Ads) */}
      {advertisingSection && (
        <DmSectionGrid
          section={advertisingSection}
          bgClass="bg-surface-slate"
          icon={<Megaphone className="h-5 w-5" />}
        />
      )}

      {/* Additional Services (Custom only) */}
      {additionalServices && (
        <DmSectionGrid
          section={additionalServices}
          bgClass="bg-surface-slate"
          icon={<Sparkles className="h-5 w-5" />}
        />
      )}

      {/* 6. Monthly Deliverables Summary */}
      <section
        className={`${
          advertisingSection ? "bg-surface-slate" : "bg-surface-slate"
        } py-14 lg:py-16`}
      >
        <Container>
          <SectionHeading
            title="Monthly Deliverables"
            subtitle="Summary of what your team receives every month."
            align="center"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {monthlyDeliverables.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-border-subtle bg-white p-6 shadow-card"
              >
                <h3 className="border-b border-border-subtle pb-3 font-heading text-lg font-bold text-brand-navy">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-text-muted"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-success" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Reporting and Analytics */}
      <DmSectionGrid
        section={reportingSection}
        bgClass="bg-surface-slate"
        icon={<BarChart3 className="h-5 w-5" />}
      />

      {/* 8. Support and Consultation */}
      <DmSectionGrid
        section={supportSection}
        bgClass="bg-surface-slate"
        icon={<Headphones className="h-5 w-5" />}
      />

      {/* 9. Important Notes */}
      <section className="bg-[#f6f7f7] py-14 lg:py-16">
        <Container>
          <SectionHeading
            title="Important Notes & Business Conditions"
            subtitle="Clear monthly terms and expectations for your digital marketing campaign."
            align="center"
          />

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-2">
            {importantNotes.map((note, idx) => (
              <div
                key={note}
                className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface-slate p-5"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
                <p className="text-sm leading-relaxed text-brand-navy">
                  <span className="font-semibold">{idx + 1}. </span>
                  {note}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 10. Frequently Asked Questions */}
      <section className="bg-surface-slate py-14 lg:py-16">
        <Container>
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle={`Common questions about ${overview.title}.`}
            align="center"
          />

          <div className="mx-auto mt-10 max-w-4xl">
            <Accordion entries={faqEntries} idPrefix={`dm-${data.slug}-faq`} />
          </div>
        </Container>
      </section>

      {/* 11. Get Started / Request a Quote CTA */}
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
              href="/packages/digital-marketing"
              variant="secondary"
              size="lg"
            >
              View All Packages
            </Button>
          </div>
        </Container>
      </section>

      <FloatingLeadWidgets />
    </>
  );
}
