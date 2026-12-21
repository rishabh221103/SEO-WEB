import Image from "next/image";
import { Container, SectionHeading } from "@/components/ui";

export interface ClientLogoMarqueeProps {
  heading: string;
  logos: { name: string; src: string }[];
}

export function ClientLogoMarquee({ heading, logos }: ClientLogoMarqueeProps) {
  return (
    <section className="border-t border-border-subtle bg-background py-14 lg:py-16">
      <Container>
        <SectionHeading title={heading} align="center" />

        <div className="mt-12 grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="flex h-14 w-full items-center justify-center px-2"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={150}
                height={52}
                className="max-h-12 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
