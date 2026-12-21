import { Container, SectionHeading } from "@/components/ui";
import type { ServiceAccordionGroup } from "@/types";
import { Accordion } from "./Accordion";

export interface ServiceAccordionsProps {
  groups: ServiceAccordionGroup[];
}

export function ServiceAccordions({ groups }: ServiceAccordionsProps) {
  return (
    <>
      {groups.map((group, idx) => {
        const bgClass = idx % 2 === 0 ? "bg-surface-muted" : "bg-background";
        const cols = group.columns ?? (group.items.length >= 10 ? 2 : 1);
        return (
          <section key={group.id} className={`${bgClass} py-14 lg:py-16`}>
            <Container>
              <SectionHeading
                title={group.heading}
                subtitle={group.intro}
                align="center"
              />
              <div
                className={`mx-auto mt-10 ${
                  cols === 2 ? "max-w-5xl" : "max-w-4xl"
                }`}
              >
                <Accordion
                  entries={group.items}
                  idPrefix={group.id}
                  columns={cols}
                />
              </div>
            </Container>
          </section>
        );
      })}
    </>
  );
}
