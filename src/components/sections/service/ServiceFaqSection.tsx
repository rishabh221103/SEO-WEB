import { JsonLd } from "@/components/seo/JsonLd";
import { Container, SectionHeading } from "@/components/ui";
import type { ServiceFaqItem } from "@/types";
import { Accordion } from "./Accordion";

export interface ServiceFaqSectionProps {
  heading: string;
  intro: string;
  items: ServiceFaqItem[];
}

export function ServiceFaqSection({
  heading,
  intro,
  items,
}: ServiceFaqSectionProps) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const entries = items.map((item, idx) => ({
    id: `faq-${idx}`,
    title: item.question,
    paragraphs: [item.answer],
  }));

  return (
    <section className="bg-surface-slate py-14 lg:py-16">
      <JsonLd data={faqJsonLd} />
      <Container>
        <SectionHeading title={heading} subtitle={intro} align="center" />

        <div className="mx-auto mt-10 max-w-4xl">
          <Accordion entries={entries} idPrefix="service-faq" />
        </div>
      </Container>
    </section>
  );
}
