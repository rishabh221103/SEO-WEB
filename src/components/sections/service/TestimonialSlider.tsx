"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { Container, SectionHeading } from "@/components/ui";
import type { ServiceTestimonial } from "@/types";

export interface TestimonialSliderProps {
  heading: string;
  intro: string;
  items: ServiceTestimonial[];
}

export function TestimonialSlider({
  heading,
  intro,
  items,
}: TestimonialSliderProps) {
  const [startIndex, setStartIndex] = useState(0);

  const visibleItems = Array.from({ length: Math.min(2, items.length) }).map(
    (_, offset) => items[(startIndex + offset) % items.length]
  );

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      id="service-testimonials"
      className="bg-surface-slate py-14 lg:py-16"
    >
      <Container>
        <SectionHeading title={heading} subtitle={intro} align="center" />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleItems.map((item) => (
            <TestimonialCard key={item.id} testimonial={item} />
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous testimonials"
            onClick={handlePrev}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-white text-brand-navy transition-colors hover:border-brand-accent hover:text-brand-accent"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next testimonials"
            onClick={handleNext}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-white text-brand-navy transition-colors hover:border-brand-accent hover:text-brand-accent"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </Container>
    </section>
  );
}
