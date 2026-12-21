"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionEntry {
  id: string;
  title: string;
  paragraphs: string[];
}

export interface AccordionProps {
  entries: AccordionEntry[];
  idPrefix: string;
  columns?: 1 | 2;
}

export function Accordion({
  entries,
  idPrefix,
  columns = 1,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(() =>
    entries[0] ? [entries[0].id] : []
  );

  const toggleEntry = (entryId: string, index: number) => {
    const clickedRow = Math.floor(index / columns);
    setOpenIds((prev) => {
      if (prev.includes(entryId)) {
        return prev.filter((id) => id !== entryId);
      }
      const sameRowIds = prev.filter((id) => {
        const idx = entries.findIndex((e) => e.id === id);
        return idx !== -1 && Math.floor(idx / columns) === clickedRow;
      });
      return [...sameRowIds, entryId];
    });
  };

  return (
    <div
      className={
        columns === 2
          ? "grid grid-cols-1 items-start gap-4 md:grid-cols-2"
          : "space-y-3"
      }
    >
      {entries.map((entry, index) => {
        const isOpen = openIds.includes(entry.id);
        const buttonId = `${idPrefix}-btn-${entry.id}`;
        const panelId = `${idPrefix}-panel-${entry.id}`;

        return (
          <div
            key={entry.id}
            className="overflow-hidden rounded-xl border border-border-subtle bg-white shadow-card"
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleEntry(entry.id, index)}
              className={`flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-base font-normal transition-colors hover:bg-surface-slate ${
                isOpen ? "bg-surface-slate text-brand-accent" : "text-brand-navy"
              }`}
            >
              <span>{entry.title}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-brand-accent transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`border-t border-border-subtle px-6 py-4 text-sm leading-relaxed text-text-muted sm:text-base ${
                isOpen ? "block" : "hidden"
              }`}
            >
              <div className="space-y-3">
                {entry.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
