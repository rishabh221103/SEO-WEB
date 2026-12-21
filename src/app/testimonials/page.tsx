import type { Metadata } from "next";
import {
  QuoteAndLeadFormsSection,
  TestimonialCard,
} from "@/components/sections";
import { Breadcrumb } from "@/components/sections/service/Breadcrumb";
import { FeaturedOnStrip } from "@/components/sections/service/FeaturedOnStrip";
import { FloatingLeadWidgets } from "@/components/sections/service/FloatingLeadWidgets";
import { Container } from "@/components/ui";
import { ecommerceSeoService } from "@/data/services/ecommerce-seo";
import { siteConfig } from "@/data/siteConfig";
import { clientTestimonialsList } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Clients Testimonials",
  description:
    "Read verified client reviews and testimonials from businesses that scaled organic traffic, leads, and sales with Ranking By SEO.",
  alternates: {
    canonical: `${siteConfig.url}/testimonials`,
  },
  openGraph: {
    title: "Clients Testimonials | Ranking By SEO",
    description:
      "See why global brands trust Ranking By SEO for SEO, eCommerce SEO, Local SEO, PPC, and AI search optimization.",
    type: "website",
  },
};

export default function TestimonialsPage() {
  return (
    <main className="flex-1">
      <section className="border-b border-border-subtle bg-surface-slate py-10 lg:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Clients Testimonials" },
            ]}
            currentPath="/testimonials"
          />

          <div className="mt-6 max-w-3xl">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Clients Testimonials
            </h1>
            <p className="mt-3 text-base leading-relaxed text-text-muted sm:text-lg">
              We value customer feedback as it inspires us to consistently improve the quality of our services. Here is what our clients have to say about working with Ranking By SEO.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-surface-muted py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {clientTestimonialsList.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
              />
            ))}
          </div>
        </Container>
      </section>

      <FeaturedOnStrip
        headingPrefix={ecommerceSeoService.featuredOn.headingPrefix}
        headingHighlight={ecommerceSeoService.featuredOn.headingHighlight}
        logos={ecommerceSeoService.featuredOn.logos}
      />

      <QuoteAndLeadFormsSection />

      <FloatingLeadWidgets />
    </main>
  );
}
