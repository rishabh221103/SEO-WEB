import type { Metadata } from "next";
import {
  ComprehensiveServicesSection,
  QuoteAndLeadFormsSection,
} from "@/components/sections";
import { Breadcrumb } from "@/components/sections/service/Breadcrumb";
import { FloatingLeadWidgets } from "@/components/sections/service/FloatingLeadWidgets";
import { Container } from "@/components/ui";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Digital Marketing & SEO Services",
  description:
    "Full-service SEO, eCommerce SEO, Local SEO, PPC, Social Media, Link Building, and AI SEO services tailored to grow your revenue.",
  alternates: {
    canonical: `${siteConfig.url}/services`,
  },
};

export default function ServicesIndexPage() {
  return (
    <main className="flex-1">
      <section className="border-b border-border-subtle bg-surface-slate py-10 lg:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Digital Marketing Services" },
            ]}
            currentPath="/services"
          />
          <div className="mt-6 max-w-3xl">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Digital Marketing &amp; SEO Services
            </h1>
            <p className="mt-3 text-base leading-relaxed text-text-muted sm:text-lg">
              Explore our complete suite of search engine optimization, paid media, content marketing, and AI search visibility services.
            </p>
          </div>
        </Container>
      </section>

      <ComprehensiveServicesSection />
      <QuoteAndLeadFormsSection />
      <FloatingLeadWidgets />
    </main>
  );
}
