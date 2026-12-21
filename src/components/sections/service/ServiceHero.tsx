import Link from "next/link";
import { Container } from "@/components/ui";
import type { BreadcrumbItem, ServiceHeroData } from "@/types";
import { Breadcrumb } from "./Breadcrumb";
import { ProposalForm } from "./ProposalForm";

export interface ServiceHeroProps {
  breadcrumb: BreadcrumbItem[];
  currentPath: string;
  hero: ServiceHeroData;
}

export function ServiceHero({
  breadcrumb,
  currentPath,
  hero,
}: ServiceHeroProps) {
  const primaryCta = hero.primaryCta.href.startsWith("/case-studies")
    ? hero.secondaryCta.href === "/testimonials"
      ? { label: "Get A Free Quote", href: "#proposal-form" }
      : { label: "See Testimonials", href: "/testimonials" }
    : hero.primaryCta;

  return (
    <section className="bg-gradient-to-b from-surface-slate to-background py-10 lg:py-14">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="space-y-5 lg:col-span-7">
            <Breadcrumb items={breadcrumb} currentPath={currentPath} />

            <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-[38px]">
              {hero.h1}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-text-muted">
              {hero.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={primaryCta.href}
                className="inline-flex items-center justify-center rounded-sm border border-brand-navy bg-white px-5 py-2.5 font-heading text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
              >
                {primaryCta.label}
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-sm bg-brand-accent px-5 py-2.5 font-heading text-sm font-semibold text-white shadow-cta transition-colors hover:bg-brand-accent-hover"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>
          </div>

          {/* Right Column: Proposal Form Card */}
          <div className="lg:col-span-5 lg:pl-6">
            <ProposalForm title={hero.formTitle} />
          </div>
        </div>
      </Container>
    </section>
  );
}
