import {
  Briefcase,
  Check,
  Code2,
  Compass,
  Layers,
  Layout,
  Sparkles,
} from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { Accordion } from "@/components/sections/service/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { webDesignExpandedData } from "@/data/services/webDesignExpanded";

export function WebDesignExpandedSections() {
  const {
    introduction,
    services,
    process,
    whyChoose,
    industries,
    technologies,
    faq,
  } = webDesignExpandedData;

  const faqEntries = faq.items.map((item, idx) => ({
    id: `wd-expanded-faq-${idx}`,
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

      {/* 1. Web Design Introduction Section */}
      <section className="bg-surface-slate py-14 lg:py-16">
        <Container>
          <SectionHeading
            title={introduction.heading}
            subtitle={introduction.subtitle}
            align="center"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {introduction.cards.map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-border-subtle bg-white p-6 shadow-card"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-brand-navy">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      {card.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 2. Our Web Design Services Section */}
      <section className="bg-[#f6f7f7] py-14 lg:py-16">
        <Container>
          <SectionHeading
            title={services.heading}
            subtitle={services.subtitle}
            align="center"
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.items.map((service) => (
              <div
                key={service.title}
                className="rounded-xl border border-border-subtle bg-surface-slate p-6 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-card-hover"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-accent/10 text-brand-accent">
                  <Layout className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-brand-navy">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Our Web Design Process Section */}
      <section className="bg-surface-slate py-14 lg:py-16">
        <Container>
          <SectionHeading
            title={process.heading}
            subtitle={process.subtitle}
            align="center"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {process.steps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-border-subtle bg-white p-6 shadow-card"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-navy font-heading text-sm font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-brand-navy">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Why Choose Our Web Design Services Section */}
      <section className="bg-[#f6f7f7] py-14 lg:py-16">
        <Container>
          <SectionHeading
            title={whyChoose.heading}
            subtitle={whyChoose.subtitle}
            align="center"
          />

          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            {whyChoose.points.map((point) => (
              <div
                key={point}
                className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface-slate p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-success/15 text-brand-success">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-brand-navy">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Industries We Serve Section */}
      <section className="bg-surface-slate py-14 lg:py-16">
        <Container>
          <SectionHeading
            title={industries.heading}
            subtitle={industries.subtitle}
            align="center"
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.items.map((industry) => (
              <div
                key={industry.title}
                className="rounded-xl border border-border-subtle bg-white p-6 shadow-card"
              >
                <div className="flex items-center gap-2.5">
                  <Briefcase className="h-4 w-4 shrink-0 text-brand-primary" />
                  <h3 className="font-heading text-base font-bold text-brand-navy">
                    {industry.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {industry.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Technologies and Design Capabilities Section */}
      <section className="bg-[#f6f7f7] py-14 lg:py-16">
        <Container>
          <SectionHeading
            title={technologies.heading}
            subtitle={technologies.subtitle}
            align="center"
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {technologies.items.map((tech) => (
              <div
                key={tech.name}
                className="rounded-xl border border-border-subtle bg-surface-slate p-4 text-center"
              >
                <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                  {tech.name === "Figma" || tech.name === "Modern UI Components" ? (
                    <Layers className="h-4 w-4" />
                  ) : tech.name === "Responsive Layouts" ||
                    tech.name === "Cross-Browser Compatibility" ? (
                    <Compass className="h-4 w-4" />
                  ) : (
                    <Code2 className="h-4 w-4" />
                  )}
                </div>
                <h3 className="mt-3 font-heading text-sm font-bold text-brand-navy">
                  {tech.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-text-muted">
                  {tech.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Frequently Asked Questions */}
      <section className="bg-surface-slate py-14 lg:py-16">
        <Container>
          <SectionHeading
            title={faq.heading}
            subtitle={faq.intro}
            align="center"
          />

          <div className="mx-auto mt-10 max-w-4xl">
            <Accordion entries={faqEntries} idPrefix="wd-expanded-faq" />
          </div>
        </Container>
      </section>
    </>
  );
}
