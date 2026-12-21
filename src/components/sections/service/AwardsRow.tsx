import { Award } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";

export interface AwardsRowProps {
  heading: string;
  intro: string;
  badges: { name: string; label: string }[];
}

export function AwardsRow({ heading, intro, badges }: AwardsRowProps) {
  return (
    <section className="border-b border-border-subtle bg-background py-14">
      <Container>
        <SectionHeading title={heading} subtitle={intro} align="center" />

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {badges.map((badge) => (
            <div
              key={badge.name}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-slate p-4 text-center shadow-card"
            >
              <Award className="h-6 w-6 text-brand-accent" />
              <span className="text-xs font-bold text-brand-navy">
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
