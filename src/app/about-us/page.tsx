import type { Metadata } from "next";
import { Building2, Clock, Mail, MapPin, Phone, Users } from "lucide-react";
import { Button, Container, SectionHeading } from "@/components/ui";
import {
  ClientsAndStatsSection,
  WhyChooseAndAwardsSection,
} from "@/components/sections";
import { Breadcrumb } from "@/components/sections/service/Breadcrumb";
import { FloatingLeadWidgets } from "@/components/sections/service/FloatingLeadWidgets";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.name}`,
  description: siteConfig.description,
  alternates: {
    canonical: "/about-us",
  },
};

export default function AboutUsPage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="bg-surface-slate py-12 lg:py-16">
        <Container>
          <div className="mb-6">
            <Breadcrumb
              items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
              currentPath="/about-us"
            />
          </div>

          <div className="max-w-3xl">
            <h1 className="font-heading text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
              About {siteConfig.name}
            </h1>
            <p className="mt-4 text-lg font-medium leading-relaxed text-brand-navy/90 sm:text-xl">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              {siteConfig.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/#request-quote" variant="primary" size="lg">
                Request A Quote
              </Button>
              <Button href="/testimonials" variant="outline" size="lg">
                See Testimonials
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Agency Overview Cards */}
      <section className="bg-[#f6f7f7] py-14 lg:py-16">
        <Container>
          <SectionHeading
            title="Who We Are"
            subtitle="Delivering measurable search visibility, digital branding, and performance marketing for global businesses."
            align="center"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-border-subtle bg-surface-slate p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                <Building2 className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-heading text-lg font-bold text-brand-navy">
                Established Since {siteConfig.foundedYear}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                Operating under {siteConfig.contact.parentCompany}, we have helped startups, SMBs, and enterprises build sustainable digital growth for over a decade.
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface-slate p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-accent/10 text-brand-accent">
                <Users className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-heading text-lg font-bold text-brand-navy">
                Dedicated Specialists
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                Our cross-functional teams cover SEO, Local SEO, E-commerce SEO, PPC Management, Social Media Marketing, PR, and Web Design.
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface-slate p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-success/15 text-brand-success">
                <Clock className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-heading text-lg font-bold text-brand-navy">
                {siteConfig.contact.hours}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                With offices across India and the United States, our team supports clients across time zones with transparent monthly reporting.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Clients & Stats */}
      <ClientsAndStatsSection />

      {/* 4. Why Choose Us & Awards */}
      <WhyChooseAndAwardsSection />

      {/* 5. Global Offices & Direct Contact */}
      <section className="bg-surface-slate py-14 lg:py-16">
        <Container>
          <SectionHeading
            title="Our Global Offices & Contact Details"
            subtitle="Connect with our teams in India and the United States."
            align="center"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.contact.offices.map((office) => (
              <div
                key={office.id}
                className="rounded-xl border border-border-subtle bg-white p-6 shadow-card"
              >
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                  <div>
                    <h3 className="font-heading text-base font-bold text-brand-navy">
                      {office.title}
                    </h3>
                    {office.addressLines.map((line) => (
                      <p
                        key={line}
                        className="mt-2 text-sm leading-relaxed text-text-muted"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 rounded-xl border border-border-subtle bg-white p-6 text-sm shadow-card">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 font-semibold text-brand-navy transition-colors hover:text-brand-accent"
            >
              <Phone className="h-4 w-4 text-brand-accent" />
              <span>{siteConfig.contact.phone} (India)</span>
            </a>
            <a
              href={siteConfig.contact.usaPhoneHref}
              className="inline-flex items-center gap-2 font-semibold text-brand-navy transition-colors hover:text-brand-accent"
            >
              <Phone className="h-4 w-4 text-brand-accent" />
              <span>{siteConfig.contact.usaPhone} (USA)</span>
            </a>
            <a
              href={siteConfig.contact.emailHref}
              className="inline-flex items-center gap-2 font-semibold text-brand-navy transition-colors hover:text-brand-accent"
            >
              <Mail className="h-4 w-4 text-brand-accent" />
              <span>{siteConfig.contact.email}</span>
            </a>
          </div>
        </Container>
      </section>

      {/* 6. Final CTA */}
      <section className="bg-brand-navy py-14 text-center text-white lg:py-16">
        <Container className="max-w-3xl">
          <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
            Ready to Grow With {siteConfig.name}?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Share your website and goals with our team to receive a tailored strategy and quote.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/#request-quote" variant="primary" size="lg">
              Request A Quote
            </Button>
            <Button href="/packages/seo" variant="outline" size="lg">
              Explore Packages
            </Button>
          </div>
        </Container>
      </section>

      <FloatingLeadWidgets />
    </>
  );
}
