import Image from "next/image";
import { Container, SectionHeading } from "@/components/ui";
import type { ServiceGridItem } from "@/types";

export interface FeatureGridProps {
  heading: string;
  intro: string;
  items: ServiceGridItem[];
}

export function FeatureGrid({ heading, intro, items }: FeatureGridProps) {
  return (
    <section className="bg-background py-14 lg:py-16">
      <Container>
        <SectionHeading title={heading} subtitle={intro} align="center" />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-border-subtle bg-surface-slate p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-card-hover"
            >
              {item.imageSrc && (
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  width={48}
                  height={48}
                  className="mb-4 h-12 w-12 object-contain"
                />
              )}
              <h4 className="font-heading text-lg font-bold text-brand-navy">
                {item.title}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
