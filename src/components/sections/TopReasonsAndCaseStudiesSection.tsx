import { Container, SectionHeading } from "@/components/ui";
import { Accordion } from "@/components/sections/service/Accordion";
import { topReasonsData } from "@/data/homepage";

export function TopReasonsAndCaseStudiesSection() {
  const reasonEntries = topReasonsData.items.map((reason) => ({
    id: reason.id,
    title: reason.title,
    paragraphs: [reason.description],
  }));

  return (
    <section className="bg-[#f6f7f7] py-14 lg:py-16">
      <Container>
        <SectionHeading
          title={topReasonsData.heading}
          subtitle={topReasonsData.subtitle}
          align="center"
        />

        <div className="mx-auto mt-10 max-w-5xl">
          <Accordion
            entries={reasonEntries}
            idPrefix="home-top-reasons"
            columns={2}
          />
        </div>
      </Container>
    </section>
  );
}
