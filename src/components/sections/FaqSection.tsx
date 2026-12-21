"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { faqData } from "@/data/homepage";

export function FaqSection() {
  const [activeCategoryId, setActiveCategoryId] = useState(
    faqData.categories[0].id
  );
  const [openQuestion, setOpenQuestion] = useState<string | null>(
    faqData.categories[0].items[0].question
  );

  const activeCategory =
    faqData.categories.find((c) => c.id === activeCategoryId) ??
    faqData.categories[0];

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategoryId(categoryId);
    const nextCat = faqData.categories.find((c) => c.id === categoryId);
    setOpenQuestion(nextCat?.items[0]?.question ?? null);
  };

  return (
    <section className="bg-surface-slate py-16 lg:py-20">
      <Container>
        <SectionHeading
          title={faqData.heading}
          subtitle={faqData.subtitle}
          align="center"
        />

        {/* Category Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {faqData.categories.map((category) => {
            const isActive = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryChange(category.id)}
                className={`rounded-full border px-5 py-2.5 font-heading text-sm font-bold transition-all ${
                  isActive
                    ? "border-brand-accent bg-brand-accent text-white shadow-cta"
                    : "border-border-subtle bg-white text-brand-navy hover:border-brand-accent/50"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Accordion Items */}
        <div className="mx-auto mt-8 max-w-4xl space-y-3">
          {activeCategory.items.map((item) => {
            const isOpen = openQuestion === item.question;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-xl border border-border-subtle bg-white shadow-card"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenQuestion((prev) =>
                      prev === item.question ? null : item.question
                    )
                  }
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-base font-normal transition-colors hover:bg-surface-slate/60 ${
                    isOpen ? "bg-surface-slate text-brand-accent" : "text-brand-navy"
                  }`}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-brand-accent transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-border-subtle px-6 py-4 text-sm leading-relaxed text-text-muted sm:text-base">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
