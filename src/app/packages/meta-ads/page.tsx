import type { Metadata } from "next";
import { AlertCircle, Check, Mail, Phone } from "lucide-react";
import { Button, Container, SectionHeading } from "@/components/ui";
import { Accordion } from "@/components/sections/service/Accordion";
import { Breadcrumb } from "@/components/sections/service/Breadcrumb";
import { FloatingLeadWidgets } from "@/components/sections/service/FloatingLeadWidgets";
import { JsonLd } from "@/components/seo/JsonLd";
import { metaAdsOverviewData } from "@/data/packages/metaAdsPlans";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = metaAdsOverviewData.metadata;

export default function MetaAdsPackagesPage() {
  const {
    hero,
    advertisingBudgetNote,
    packages,
    comparison,
    importantConditions,
    faq,
    ctaSection,
  } = metaAdsOverviewData;

  const faqEntries = faq.items.map((item, idx) => ({
    id: `meta-ads-faq-${idx}`,
    title: item.question,
    paragraphs: [item.answer],
  }));

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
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

      {/* 1. Hero Section */}
      <section className="bg-surface-slate py-12 lg:py-16">
        <Container>
          <div className="mb-6">
            <Breadcrumb
              items={metaAdsOverviewData.breadcrumb}
              currentPath={metaAdsOverviewData.canonicalPath}
            />
          </div>

          <div className="max-w-3xl">
            <h1 className="font-heading text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
              {hero.heading}
            </h1>

            <p className="mt-4 text-lg font-medium leading-relaxed text-brand-navy/90 sm:text-xl">
              {hero.subheading}
            </p>

            <p className="mt-4 text-base leading-relaxed text-text-muted">
              {hero.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={hero.primaryCta.href} variant="primary" size="lg">
                {hero.primaryCta.label}
              </Button>
              <Button
                href={hero.secondaryCta.href}
                variant="outline"
                size="lg"
              >
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Pricing Cards Section */}
      <section id="pricing-packages" className="bg-[#f6f7f7] py-14 lg:py-20">
        <Container>
          <SectionHeading
            title="Choose Your Meta Ads Package"
            subtitle="Targeted Facebook and Instagram advertising management plans built for awareness, leads, and sales."
            align="center"
          />

          <div className="mx-auto mt-5 max-w-3xl rounded-lg border border-brand-primary/20 bg-brand-primary/5 px-4 py-3 text-center text-xs text-brand-navy sm:text-sm">
            <span className="font-bold">{advertisingBudgetNote.label} </span>
            {advertisingBudgetNote.text}
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-xl border bg-white p-6 transition-all duration-200 hover:-translate-y-1 sm:p-8 ${
                  pkg.isPopular
                    ? "border-brand-accent shadow-card-hover ring-1 ring-brand-accent/20"
                    : "border-border-subtle shadow-card hover:shadow-card-hover"
                }`}
              >
                {pkg.badge && (
                  <div className="absolute -top-3 left-6">
                    <span className="inline-block rounded bg-brand-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      {pkg.badge}
                    </span>
                  </div>
                )}

                <div>
                  <h2 className="font-heading text-xl font-bold text-brand-navy">
                    {pkg.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {pkg.shortDescription}
                  </p>

                  {/* Price Block */}
                  <div className="mt-5 border-y border-border-subtle py-4">
                    {pkg.pricePrefix && (
                      <span className="block text-xs font-semibold uppercase tracking-wider text-brand-primary">
                        {pkg.pricePrefix}
                      </span>
                    )}
                    <div className="mt-0.5 flex items-baseline gap-1.5">
                      <span className="font-heading text-3xl font-extrabold text-brand-navy">
                        {pkg.price}
                      </span>
                      <span className="text-sm font-medium text-text-muted">
                        {pkg.billingCycle}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-text-subtle">
                      Management fee only (ad spend separate)
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <ul className="mt-5 space-y-3">
                    {pkg.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-brand-navy"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-success" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <Button
                    href={pkg.ctaHref}
                    variant={pkg.isPopular ? "primary" : "secondary"}
                    size="lg"
                    fullWidth
                  >
                    {pkg.ctaLabel}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Package Comparison Table */}
      <section className="bg-surface-slate py-14 lg:py-20">
        <Container>
          <SectionHeading
            title={comparison.heading}
            subtitle={comparison.subtitle}
            align="center"
          />

          <div className="mt-10 overflow-x-auto rounded-2xl border border-border-subtle bg-white shadow-card">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="bg-brand-navy text-white">
                  <th className="w-[34%] px-6 py-4 font-heading text-base font-bold">
                    Features
                  </th>
                  <th className="px-4 py-4 text-center font-heading text-base font-bold">
                    Basic
                  </th>
                  <th className="bg-brand-accent/15 px-4 py-4 text-center font-heading text-base font-bold">
                    Premium
                  </th>
                  <th className="px-4 py-4 text-center font-heading text-base font-bold">
                    Custom
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((row) => (
                  <tr
                    key={row.feature}
                    className="border-b border-border-subtle last:border-b-0 hover:bg-surface-slate/60"
                  >
                    <td className="px-6 py-3.5 text-sm font-semibold text-brand-navy">
                      {row.feature}
                    </td>
                    <td className="px-4 py-3.5 text-center text-sm text-text-muted">
                      {row.basic}
                    </td>
                    <td className="bg-brand-accent/[0.03] px-4 py-3.5 text-center text-sm font-medium text-brand-navy">
                      {row.premium}
                    </td>
                    <td className="px-4 py-3.5 text-center text-sm text-brand-navy">
                      {row.custom}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* 4. Important Service Conditions */}
      <section className="bg-[#f6f7f7] py-14 lg:py-16">
        <Container>
          <SectionHeading
            title={importantConditions.heading}
            subtitle={importantConditions.subtitle}
            align="center"
          />

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-2">
            {importantConditions.items.map((condition, idx) => (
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

      {/* 5. FAQ Section */}
      <section className="bg-surface-slate py-14 lg:py-16">
        <Container>
          <SectionHeading
            title={faq.heading}
            subtitle={faq.intro}
            align="center"
          />

          <div className="mx-auto mt-10 max-w-4xl">
            <Accordion entries={faqEntries} idPrefix="meta-ads-faq" />
          </div>
        </Container>
      </section>

      {/* 6. Get Started / Contact Us CTA */}
      <section className="bg-brand-navy py-14 text-center text-white lg:py-16">
        <Container className="max-w-3xl">
          <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
            {ctaSection.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {ctaSection.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              href={ctaSection.primaryCta.href}
              variant="primary"
              size="lg"
            >
              {ctaSection.primaryCta.label}
            </Button>
            <Button
              href={ctaSection.secondaryCta.href}
              variant="outline"
              size="lg"
            >
              {ctaSection.secondaryCta.label}
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6 border-t border-white/15 pt-6 text-sm text-slate-200">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-brand-accent"
            >
              <Phone className="h-4 w-4 text-brand-accent" />
              <span>{siteConfig.contact.phone}</span>
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-brand-accent"
            >
              <Mail className="h-4 w-4 text-brand-accent" />
              <span>{siteConfig.contact.email}</span>
            </a>
          </div>
        </Container>
      </section>

      <FloatingLeadWidgets />
    </>
  );
}
