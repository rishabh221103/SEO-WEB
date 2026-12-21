import type { ElementType } from "react";
import {
  BadgeDollarSign,
  Brain,
  Megaphone,
  Rocket,
  Target,
  TrendingUp,
} from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import type { ServiceFeatureCard } from "@/types";

const iconMap: Record<string, ElementType> = {
  Target,
  TrendingUp,
  BadgeDollarSign,
  Rocket,
  Megaphone,
  Brain,
};

export interface FeatureCardsProps {
  heading: string;
  items: ServiceFeatureCard[];
}

export function FeatureCards({ heading, items }: FeatureCardsProps) {
  return (
    <section className="bg-surface-slate py-14 lg:py-16">
      <Container>
        <SectionHeading title={heading} align="center" />

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {items.map((item) => {
            const Icon = iconMap[item.iconName] ?? Rocket;
            return (
              <div
                key={item.id}
                className="flex h-full flex-col overflow-hidden rounded-lg border border-border-subtle bg-white shadow-card transition-transform duration-200 hover:-translate-y-1 hover:shadow-card-hover"
              >
                {/* Coral-Orange Header Bar */}
                <div className="bg-brand-accent px-5 py-3.5 text-center">
                  <h4 className="font-heading text-base font-bold text-white sm:text-lg">
                    {item.title}
                  </h4>
                </div>

                {/* Centered Body */}
                <div className="flex flex-1 flex-col items-center px-7 py-8 text-center">
                  <Icon
                    className="h-14 w-14 stroke-[1.5] text-brand-navy"
                    aria-hidden="true"
                  />
                  <p className="mt-6 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
