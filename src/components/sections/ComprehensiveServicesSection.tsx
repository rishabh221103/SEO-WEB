import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge, Container, SectionHeading } from "@/components/ui";
import { comprehensiveServicesData } from "@/data/homepage";

const serviceIcons: Record<string, string> = {
  "on-page-seo": "/images/rbs/on_page_seo.png",
  "off-page-seo": "/images/rbs/off_page_seo.png",
  "technical-seo": "/images/rbs/technical_seo.png",
  "ecommerce-seo": "/images/rbs/ecommerce_seo.png",
  "organic-seo": "/images/rbs/organic_seo.png",
  "local-seo": "/images/rbs/local_seo.png",
  "seo-consulting": "/images/rbs/seo_consulting_services.png",
  "small-business-seo": "/images/rbs/small_business_seo.png",
  "app-store-seo": "/images/rbs/app_store_seo.png",
  "international-seo": "/images/rbs/international_seo.png",
  "white-label-seo": "/images/rbs/white_label_seo_services.png",
  "ai-seo": "/images/rbs/voice_search_seo.png",
};

export function ComprehensiveServicesSection() {
  return (
    <section className="bg-white py-14 lg:py-16">
      <Container>
        <SectionHeading
          title={comprehensiveServicesData.heading}
          subtitle={comprehensiveServicesData.subtitle}
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {comprehensiveServicesData.items.map((service) => {
            const iconSrc = serviceIcons[service.id];
            return (
              <div
                key={service.id}
                className={`flex flex-col justify-between rounded-2xl border bg-[#f8f8f8] p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-card-hover ${
                  service.featured
                    ? "border-brand-accent ring-1 ring-brand-accent/20"
                    : "border-border-subtle"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    {iconSrc && (
                      <img
                        src={iconSrc}
                        alt={service.title}
                        className="h-12 w-12 object-contain"
                      />
                    )}
                    {service.featured && (
                      <Badge variant="accent">AI-Inclusive</Badge>
                    )}
                  </div>

                  <h4 className="mt-4 font-heading text-lg font-bold text-brand-navy">
                    {service.title}
                  </h4>

                  <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-2">
                  <Link
                    href={service.slug}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent hover:text-brand-accent-hover"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
