"use client";

import { useState } from "react";
import { Container, SectionHeading } from "@/components/ui";
import { processData } from "@/data/homepage";

export function ProcessSection() {
  const [activeId, setActiveId] = useState(processData.steps[0].id);
  const activeStep =
    processData.steps.find((s) => s.id === activeId) ?? processData.steps[0];

  return (
    <section className="border-y border-border-subtle bg-[#f6f7f7] py-14 lg:py-16">
      <Container>
        <SectionHeading
          title={processData.heading}
          subtitle={processData.subtitle}
          align="center"
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 10 Step Buttons */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {processData.steps.map((step) => {
              const isActive = step.id === activeStep.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveId(step.id)}
                  className={`rounded-xl border px-4 py-3 text-left font-heading text-sm font-bold transition-all ${
                    isActive
                      ? "border-brand-navy bg-brand-navy text-white shadow-card"
                      : "border-border-subtle bg-[#f8f8f8] text-brand-navy hover:border-brand-accent/50"
                  }`}
                >
                  {step.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Active Step Detail */}
          <div className="rounded-2xl border border-border-subtle bg-[#f8f8f8] p-6 shadow-card sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center rounded-full bg-brand-accent/10 px-3 py-1 text-xs font-bold text-brand-accent">
              Step {activeStep.stepNumber} of {processData.steps.length}
            </div>
            <h3 className="mt-3 font-heading text-2xl font-bold text-brand-navy">
              {activeStep.title}
            </h3>
            <div className="mt-4 space-y-4">
              {activeStep.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-text-muted sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
