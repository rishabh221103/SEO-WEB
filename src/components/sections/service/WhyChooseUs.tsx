import Image from "next/image";
import { Container, SectionHeading } from "@/components/ui";
import type { WhyChooseItem } from "@/types";

export interface WhyChooseUsProps {
  heading: string;
  intro: string;
  items: WhyChooseItem[];
  imageSrc: string;
  imageAlt: string;
}

export function WhyChooseUs({
  heading,
  intro,
  items,
  imageSrc,
  imageAlt,
}: WhyChooseUsProps) {
  return (
    <section className="bg-surface-muted py-14 lg:py-16">
      <Container>
        <SectionHeading title={heading} subtitle={intro} align="center" />

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {items.map((item) => (
              <div
                key={item.number}
                className="flex items-start gap-5 rounded-xl border border-border-subtle bg-white p-6 shadow-card"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-accent font-heading text-xl font-extrabold text-white">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white p-3 shadow-card">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={480}
                height={380}
                className="h-auto w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
