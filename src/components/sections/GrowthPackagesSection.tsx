import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { growthPackagesData } from "@/data/homepage";

const packageIcons: Record<string, string> = {
  "seo-ai": "/images/rbs/leads.png",
  "ecommerce-seo": "/images/rbs/sales.png",
  "local-seo": "/images/rbs/local-customers.png",
  "digital-marketing": "/images/rbs/brand-promotion.png",
};

export function GrowthPackagesSection() {
  return (
    <section className="bg-[#f8f8f8] py-14 lg:py-16">
      <Container>
        <SectionHeading
          title={growthPackagesData.heading}
          align="center"
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {growthPackagesData.items.map((item) => {
            const iconSrc = packageIcons[item.id];
            return (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-brand-navy/80 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-brand-accent hover:shadow-card-hover"
              >
                {/* Top Header Bar */}
                <div className="bg-brand-navy px-4 py-3 text-center transition-colors duration-200 group-hover:bg-brand-accent">
                  <h5 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
                    {item.eyebrow}
                  </h5>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col items-center justify-between px-6 py-8 text-center">
                  <div className="flex flex-col items-center">
                    {iconSrc && (
                      <img
                        src={iconSrc}
                        alt={item.title}
                        className="mb-6 h-20 w-20 object-contain"
                      />
                    )}
                    <h3 className="font-heading text-lg font-bold text-brand-navy transition-colors duration-200 group-hover:text-brand-accent">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7">
                    <Link
                      href={item.href}
                      className="inline-flex items-center justify-center gap-1 rounded-md bg-brand-navy px-6 py-2.5 font-heading text-sm font-semibold text-white transition-colors duration-200 group-hover:bg-brand-accent"
                    >
                      <span>{item.ctaLabel}</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
