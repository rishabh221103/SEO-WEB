import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Globe,
  Headphones,
  Megaphone,
  Search,
  Server,
  Share2,
  ShieldAlert,
} from "lucide-react";
import { Button, Container, SectionHeading } from "@/components/ui";
import { Breadcrumb } from "@/components/sections/service/Breadcrumb";
import { FloatingLeadWidgets } from "@/components/sections/service/FloatingLeadWidgets";
import {
  BuyNowTrigger,
  type BuyNowOption,
} from "@/components/sections/branding/BuyNowTrigger";
import type {
  BrandingDetailSection,
  BrandingPackageDetailData,
} from "@/data/brandingDetails";

function DetailSectionBlock({
  section,
  bgClass,
  icon,
  packageName,
  buyNowOptions,
  showBuyNow = false,
}: {
  section: BrandingDetailSection;
  bgClass: "bg-white" | "bg-surface-slate";
  icon: React.ReactNode;
  packageName: string;
  buyNowOptions: BuyNowOption[];
  showBuyNow?: boolean;
}) {
  return (
    <section id={section.id} className={`${bgClass} py-14 lg:py-16`}>
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
              {icon}
            </span>
            <div>
              <h2 className="font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
                {section.title}
              </h2>
              {section.platforms && section.platforms.length > 0 && (
                <p className="mt-1 text-sm font-medium text-brand-primary">
                  Platforms: {section.platforms.join(" • ")}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {typeof section.price === "number" && (
              <span className="font-heading text-base font-bold text-brand-navy">
                ₹{section.price.toLocaleString("en-IN")}
              </span>
            )}
            <span
              className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
                section.billingBadge.includes("One-Time")
                  ? "bg-brand-primary/10 text-brand-primary"
                  : "bg-brand-accent/10 text-brand-accent"
              }`}
            >
              {section.billingBadge}
            </span>
            {showBuyNow && (
              <BuyNowTrigger
                packageName={packageName}
                options={buyNowOptions}
                defaultSelectedId={section.id}
              />
            )}
          </div>
        </div>

        {section.intro && (
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-text-muted">
            {section.intro}
          </p>
        )}

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {section.items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col rounded-xl border border-border-subtle bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <h3 className="font-heading text-base font-bold text-brand-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {item.description}
              </p>
              {item.bullets && item.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-border-subtle pt-3">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-xs text-brand-navy sm:text-sm"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-success" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {section.note && (
          <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-brand-accent/25 bg-brand-accent/5 px-4 py-3 text-sm text-brand-navy">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
            <span>{section.note}</span>
          </div>
        )}
      </Container>
    </section>
  );
}

export function BrandingPackageDetailTemplate({
  data,
}: {
  data: BrandingPackageDetailData;
}) {
  const {
    hero,
    websiteSection,
    domainHostingSection,
    seoSection,
    smmSection,
    advertisingSection,
    supportSection,
    whatsIncludedSummary,
    importantConditions,
    exclusions,
    finalCta,
  } = data;

  const packageName = `${hero.packageLabel} – ${hero.title}`;
  const allSections = [
    websiteSection,
    domainHostingSection,
    seoSection,
    smmSection,
    ...(advertisingSection ? [advertisingSection] : []),
    supportSection,
  ];
  const buyNowOptions: BuyNowOption[] = allSections.map((sec) => ({
    id: sec.id,
    title: sec.title,
    billingBadge: sec.billingBadge,
    price: sec.price ?? 0,
    summary: sec.items
      .slice(0, 4)
      .map((item) => item.title.replace(/^\d+\.\s*/, "")),
  }));

  return (
    <>
      {/* 1 & 2. Breadcrumb + Package Hero Section */}
      <section className="bg-surface-slate py-12 lg:py-16">
        <Container>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Breadcrumb
              items={data.breadcrumb}
              currentPath={data.canonicalPath}
            />
            <Link
              href="/branding"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-accent"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Branding / View All Packages</span>
            </Link>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="font-heading text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
                  {hero.title}
                </h1>
                {hero.displayPrice && (
                  <span className="inline-flex shrink-0 items-center rounded-full border border-brand-accent/30 bg-brand-accent/10 px-4 py-1.5 font-heading text-lg font-extrabold text-brand-accent sm:text-xl">
                    {hero.displayPrice}
                  </span>
                )}
              </div>

              <p className="mt-4 text-lg leading-relaxed text-text-muted">
                {hero.description}
              </p>

              {hero.overviewNote && (
                <p className="mt-3 rounded-lg border border-brand-primary/20 bg-white px-4 py-3 text-sm font-medium text-brand-navy">
                  {hero.overviewNote}
                </p>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={hero.primaryCta.href} variant="primary" size="lg">
                  {hero.primaryCta.label}
                </Button>
                {hero.secondaryCta && (
                  <Button
                    href={hero.secondaryCta.href}
                    variant="outline"
                    size="lg"
                  >
                    {hero.secondaryCta.label}
                  </Button>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-card lg:col-span-5">
              <h2 className="font-heading text-lg font-bold text-brand-navy">
                Package Overview
              </h2>
              <p className="mt-1 text-xs text-text-muted">
                Key pillars included in {hero.title}
              </p>
              <ul className="mt-4 space-y-3 border-t border-border-subtle pt-4">
                {hero.highlights.map((item) => (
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

      {/* 3. Website Development Section */}
      <DetailSectionBlock
        section={websiteSection}
        bgClass="bg-surface-slate"
        icon={<Globe className="h-5 w-5" />}
        packageName={packageName}
        buyNowOptions={buyNowOptions}
        showBuyNow
      />

      {/* 4. Domain & Web Hosting Section */}
      <DetailSectionBlock
        section={domainHostingSection}
        bgClass="bg-surface-slate"
        icon={<Server className="h-5 w-5" />}
        packageName={packageName}
        buyNowOptions={buyNowOptions}
      />

      {/* 5. SEO Services Section */}
      <DetailSectionBlock
        section={seoSection}
        bgClass="bg-surface-slate"
        icon={<Search className="h-5 w-5" />}
        packageName={packageName}
        buyNowOptions={buyNowOptions}
      />

      {/* 6. Social Media Marketing Section */}
      <DetailSectionBlock
        section={smmSection}
        bgClass="bg-surface-slate"
        icon={<Share2 className="h-5 w-5" />}
        packageName={packageName}
        buyNowOptions={buyNowOptions}
      />

      {/* 7. Advertising Section (where applicable) */}
      {advertisingSection && (
        <DetailSectionBlock
          section={advertisingSection}
          bgClass="bg-surface-slate"
          icon={<Megaphone className="h-5 w-5" />}
          packageName={packageName}
          buyNowOptions={buyNowOptions}
        />
      )}

      {/* 8. Support and Maintenance Section */}
      <DetailSectionBlock
        section={supportSection}
        bgClass={advertisingSection ? "bg-surface-slate" : "bg-surface-slate"}
        icon={<Headphones className="h-5 w-5" />}
        packageName={packageName}
        buyNowOptions={buyNowOptions}
      />

      {/* 9. What's Included / Deliverables Section */}
      <section
        className={`${
          advertisingSection ? "bg-white" : "bg-surface-slate"
        } py-14 lg:py-16`}
      >
        <Container>
          <SectionHeading
            title={`What's Included in ${hero.title}`}
            subtitle="Quick summary of all deliverables grouped by one-time setup and monthly marketing."
            align="center"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {whatsIncludedSummary.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-border-subtle bg-white p-6 shadow-card"
              >
                <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
                  <h3 className="font-heading text-lg font-bold text-brand-navy">
                    {group.title}
                  </h3>
                  <span className="rounded-full bg-surface-slate px-3 py-1 text-xs font-semibold text-brand-navy">
                    {group.billingBadge}
                  </span>
                </div>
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

      {/* 10. Important Notes and Exclusions */}
      <section
        className={`${
          advertisingSection ? "bg-surface-slate" : "bg-white"
        } py-14 lg:py-16`}
      >
        <Container>
          <SectionHeading
            title="Important Notes & Business Conditions"
            subtitle="Clear scope, billing, and service expectations before you get started."
            align="center"
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-border-subtle bg-white p-6 shadow-card">
              <div className="flex items-center gap-2.5 border-b border-border-subtle pb-3">
                <AlertCircle className="h-5 w-5 text-brand-primary" />
                <h3 className="font-heading text-lg font-bold text-brand-navy">
                  Important Business Conditions
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {importantConditions.map((condition) => (
                  <li
                    key={condition}
                    className="flex items-start gap-2.5 text-sm text-text-muted"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{condition}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border-subtle bg-white p-6 shadow-card">
              <div className="flex items-center gap-2.5 border-b border-border-subtle pb-3">
                <ShieldAlert className="h-5 w-5 text-brand-accent" />
                <h3 className="font-heading text-lg font-bold text-brand-navy">
                  Package Exclusions & Scope Notes
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {exclusions.map((exclusion) => (
                  <li
                    key={exclusion}
                    className="flex items-start gap-2.5 text-sm text-text-muted"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                    <span>{exclusion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 10. Final CTA Section */}
      <section className="bg-brand-navy py-14 text-center text-white lg:py-16">
        <Container className="max-w-3xl">
          <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
            {finalCta.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {finalCta.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              href={finalCta.primaryCta.href}
              variant="primary"
              size="lg"
            >
              {finalCta.primaryCta.label}
            </Button>
            {finalCta.secondaryCta && (
              <Button
                href={finalCta.secondaryCta.href}
                variant="outline"
                size="lg"
              >
                {finalCta.secondaryCta.label}
              </Button>
            )}
            <Button href="/branding" variant="secondary" size="lg">
              View All Packages
            </Button>
          </div>
        </Container>
      </section>

      <FloatingLeadWidgets />
    </>
  );
}
