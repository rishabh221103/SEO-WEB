"use client";

import { useState } from "react";
import { Check, Layers } from "lucide-react";
import type { BrandingPackageTier } from "@/data/branding";

export interface BrandingWhatsIncludedProps {
  packages: BrandingPackageTier[];
}

export function BrandingWhatsIncluded({ packages }: BrandingWhatsIncludedProps) {
  const [activeId, setActiveId] = useState<BrandingPackageTier["id"]>(
    packages[1]?.id ?? packages[0].id
  );

  const activePackage =
    packages.find((pkg) => pkg.id === activeId) ?? packages[0];

  return (
    <div className="mt-10">
      {/* Tier Selector Tabs */}
      <div
        role="tablist"
        aria-label="Select package to inspect deliverables"
        className="mx-auto flex max-w-2xl flex-wrap justify-center gap-2 rounded-xl border border-border-subtle bg-white p-2 shadow-card"
      >
        {packages.map((pkg) => {
          const isSelected = pkg.id === activePackage.id;
          return (
            <button
              key={pkg.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(pkg.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                isSelected
                  ? "bg-brand-navy text-white shadow-card"
                  : "text-brand-navy hover:bg-surface-slate"
              }`}
            >
              <span>{pkg.name.split("–")[0].trim()}</span>
              {pkg.isPopular && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    isSelected
                      ? "bg-brand-accent text-white"
                      : "bg-brand-accent/10 text-brand-accent"
                  }`}
                >
                  Popular
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Package Pillar Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {activePackage.sections.map((section) => (
          <div
            key={`${activePackage.id}-${section.title}`}
            className="flex flex-col rounded-xl border border-border-subtle bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                  <Layers className="h-4 w-4" />
                </span>
                <h3 className="font-heading text-lg font-bold text-brand-navy">
                  {section.title}
                </h3>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  section.billingBadge.includes("One-Time")
                    ? "bg-brand-primary/10 text-brand-primary"
                    : "bg-brand-accent/10 text-brand-accent"
                }`}
              >
                {section.billingBadge}
              </span>
            </div>

            <ul className="mt-4 grid gap-2.5 sm:grid-cols-1">
              {section.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-text-muted"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-success" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
