import { Fragment } from "react";
import type { Metadata } from "next";
import {
  Check,
  Info,
  Mail,
  Minus,
  Phone,
} from "lucide-react";
import { Badge, Button, Container, SectionHeading } from "@/components/ui";
import { Breadcrumb } from "@/components/sections/service/Breadcrumb";
import { ProposalForm } from "@/components/sections/service/ProposalForm";
import { ServiceFaqSection } from "@/components/sections/service/ServiceFaqSection";
import { FloatingLeadWidgets } from "@/components/sections/service/FloatingLeadWidgets";
import { BrandingWhatsIncluded } from "@/components/sections/branding/BrandingWhatsIncluded";
import { brandingPageData } from "@/data/branding";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = brandingPageData.metadata;

export default function BrandingPage() {
  const {
    hero,
    pricingSection,
    packages,
    whatsIncluded,
    comparison,
    importantNotes,
    faq,
    ctaSection,
  } = brandingPageData;

  return (
    <>
      {/* 1. Hero Section */}
      <section className="bg-surface-slate py-12 lg:py-16">
        <Container>
          <div className="mb-6">
            <Breadcrumb
              items={brandingPageData.breadcrumb}
              currentPath={brandingPageData.canonicalPath}
            />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Badge variant="accent" className="mb-4">
                {hero.eyebrow}
              </Badge>

              <h1 className="font-heading text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
                {hero.heading}
              </h1>

              <p className="mt-4 text-lg font-medium leading-relaxed text-brand-navy/90 sm:text-xl">
                {hero.subtitle}
              </p>

              <p className="mt-4 text-base leading-relaxed text-text-muted">
                {hero.intro}
              </p>

              <ul className="mt-6 space-y-2.5">
                {hero.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-brand-navy"
                  >
                    <Check className="h-4 w-4 shrink-0 text-brand-success" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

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

            <div className="lg:col-span-5">
              <ProposalForm title={ctaSection.formTitle} />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Pricing Section */}
      <section id="pricing-packages" className="bg-white py-14 lg:py-20">
        <Container>
          <SectionHeading
            title={pricingSection.heading}
            subtitle={pricingSection.subtitle}
            align="center"
          />

          <div className="mx-auto mt-4 max-w-2xl rounded-lg border border-brand-primary/20 bg-brand-primary/5 px-4 py-2.5 text-center text-xs font-medium text-brand-navy sm:text-sm">
            {pricingSection.billingClarification}
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-xl border bg-white p-6 transition-all duration-200 hover:-translate-y-1 sm:p-8 ${
                  pkg.isPopular
                    ? "border-brand-accent shadow-card-hover"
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
                  <h3 className="font-heading text-xl font-bold text-brand-navy">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {pkg.tagline}
                  </p>

                  {/* Simple Pricing & Billing Summary */}
                  <div className="mt-5 border-y border-border-subtle py-4">
                    {pkg.pricing.oneTimePrice || pkg.pricing.monthlyPrice ? (
                      <div className="space-y-1.5 text-sm">
                        {pkg.pricing.oneTimePrice && (
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-text-muted">
                              {pkg.pricing.oneTimeLabel}
                            </span>
                            <span className="font-heading text-lg font-bold text-brand-navy">
                              {pkg.pricing.oneTimePrice}
                            </span>
                          </div>
                        )}
                        {pkg.pricing.monthlyPrice && (
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-text-muted">
                              {pkg.pricing.monthlyLabel}
                            </span>
                            <span className="font-heading text-lg font-bold text-brand-navy">
                              {pkg.pricing.monthlyPrice}
                            </span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div>
                        <p className="font-heading text-base font-bold text-brand-navy">
                          {pkg.pricing.fallbackLabel}
                        </p>
                        <p className="mt-1 text-xs text-text-muted">
                          {pkg.pricing.note}
                        </p>
                      </div>
                    )}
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

      {/* 3. What's Included Section */}
      <section className="bg-surface-slate py-14 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow={whatsIncluded.eyebrow}
            title={whatsIncluded.heading}
            subtitle={whatsIncluded.subtitle}
            align="center"
          />

          <BrandingWhatsIncluded packages={packages} />
        </Container>
      </section>

      {/* 4. Package Comparison Table */}
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow={comparison.eyebrow}
            title={comparison.heading}
            subtitle={comparison.subtitle}
            align="center"
          />

          <div className="mt-10 overflow-x-auto rounded-2xl border border-border-subtle bg-white shadow-card">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="bg-brand-navy text-white">
                  <th className="w-[34%] px-6 py-5 font-heading text-base font-bold">
                    Deliverables &amp; Features
                  </th>
                  {packages.map((pkg) => (
                    <th
                      key={pkg.id}
                      className={`px-4 py-5 text-center ${
                        pkg.isPopular ? "bg-brand-accent/15" : ""
                      }`}
                    >
                      {pkg.badge && (
                        <span className="mb-1.5 inline-block rounded-full bg-brand-accent px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          {pkg.badge}
                        </span>
                      )}
                      <div className="font-heading text-base font-bold text-white">
                        {pkg.name.split("–")[0].trim()}
                      </div>
                      <div className="mt-0.5 text-xs font-normal text-slate-300">
                        {pkg.name.split("–")[1]?.trim()}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {comparison.categories.map((category) => (
                  <Fragment key={category.id}>
                    <tr className="bg-surface-slate">
                      <td
                        colSpan={4}
                        className="border-y border-border-subtle px-6 py-3 font-heading text-sm font-bold text-brand-navy"
                      >
                        {category.title}
                      </td>
                    </tr>
                    {category.rows.map((row) => (
                      <tr
                        key={row.feature}
                        className="border-b border-border-subtle last:border-b-0 hover:bg-surface-slate/60"
                      >
                        <td className="px-6 py-3.5 text-sm font-medium text-brand-navy">
                          {row.feature}
                        </td>
                        {([row.basic, row.premium, row.custom] as const).map(
                          (val, idx) => (
                            <td
                              key={idx}
                              className={`px-4 py-3.5 text-center text-sm ${
                                packages[idx]?.isPopular
                                  ? "bg-brand-accent/[0.03]"
                                  : ""
                              }`}
                            >
                              {val === true ? (
                                <Check className="mx-auto h-4 w-4 text-brand-success" />
                              ) : val === false ? (
                                <Minus className="mx-auto h-4 w-4 text-text-subtle/50" />
                              ) : (
                                <span className="font-medium text-brand-navy">
                                  {val}
                                </span>
                              )}
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* 5. Important Notes */}
      <section className="bg-surface-slate py-14 lg:py-16">
        <Container>
          <SectionHeading
            eyebrow={importantNotes.eyebrow}
            title={importantNotes.heading}
            subtitle={importantNotes.subtitle}
            align="center"
          />

          <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
            {importantNotes.notes.map((note) => (
              <div
                key={note.title}
                className="flex items-start gap-4 rounded-xl border border-border-subtle bg-white p-6 shadow-card"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                  <Info className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-brand-navy">
                    {note.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                    {note.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. FAQ Section */}
      <ServiceFaqSection
        heading={faq.heading}
        intro={faq.intro}
        items={faq.items}
      />

      {/* 7. Contact / Get a Quote CTA */}
      <section id="get-quote" className="bg-brand-navy py-14 text-white lg:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Badge variant="accent" className="mb-4">
                {ctaSection.eyebrow}
              </Badge>
              <h2 className="font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                {ctaSection.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                {ctaSection.subtitle}
              </p>

              <ul className="mt-6 space-y-3">
                {ctaSection.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-2.5 text-sm text-slate-200"
                  >
                    <Check className="h-4 w-4 shrink-0 text-brand-success" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-6 border-t border-white/15 pt-6 text-sm text-slate-200">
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
            </div>

            <div className="lg:col-span-5">
              <ProposalForm title={ctaSection.formTitle} />
            </div>
          </div>
        </Container>
      </section>

      <FloatingLeadWidgets />
    </>
  );
}
