import { Award } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { awardsData, whyChooseData } from "@/data/homepage";

export function WhyChooseAndAwardsSection() {
  return (
    <>
      {/* Why Choose Ranking By SEO (#f5f5f5) */}
      <section className="bg-[#f6f7f7] py-14 lg:py-16">
        <Container>
          <SectionHeading
            title={whyChooseData.heading}
            subtitle={whyChooseData.subtitle}
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseData.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl border border-border-subtle bg-white p-6 shadow-card"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-accent font-heading text-lg font-extrabold text-white">
                  {pillar.number}
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-brand-navy">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Our Awards and Partnerships (#ffffff) */}
      <section className="border-b border-border-subtle bg-[#f6f7f7] py-14 lg:py-16">
        <Container>
          <SectionHeading
            title={awardsData.heading}
            subtitle={awardsData.subtitle}
            align="center"
          />

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {awardsData.badges.map((badge) => (
              <div
                key={badge}
                className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border-subtle bg-[#f8f8f8] p-5 text-center shadow-card"
              >
                <Award className="h-7 w-7 text-brand-accent" />
                <span className="text-xs font-bold text-brand-navy">
                  {badge}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
