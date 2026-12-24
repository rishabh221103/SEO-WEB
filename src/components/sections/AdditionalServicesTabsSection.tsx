"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button, Container, SectionHeading } from "@/components/ui";
import { additionalServicesData } from "@/data/homepage";

export function AdditionalServicesTabsSection() {
  const [activeId, setActiveId] = useState(additionalServicesData.tabs[0].id);
  const activeTab =
    additionalServicesData.tabs.find((t) => t.id === activeId) ??
    additionalServicesData.tabs[0];

  return (
    <section className="bg-[#f6f7f7] py-14 lg:py-16">
      <Container>
        <SectionHeading
          title={additionalServicesData.heading}
          subtitle={additionalServicesData.subtitle}
          align="center"
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Tab List */}
          <div className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
            {additionalServicesData.tabs.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={`shrink-0 rounded-xl border px-4 py-3.5 text-left font-heading text-sm font-bold transition-all ${
                    isActive
                      ? "border-brand-accent bg-brand-accent text-white shadow-cta"
                      : "border-border-subtle bg-white text-brand-navy hover:border-brand-accent/40"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Tab Content */}
          <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-card sm:p-8 lg:col-span-8">
            <h3 className="font-heading text-2xl font-bold text-brand-navy">
              {activeTab.label}
            </h3>
            <div className="mt-4 space-y-4">
              {activeTab.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-text-muted sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-6">
              <Button href={activeTab.href} variant="primary" size="md">
                {activeTab.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
