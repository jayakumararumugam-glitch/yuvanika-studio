"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

/** Accessible FAQ accordion with single-item or multi-item toggle support. */
export function FaqAccordion({
  items,
  allowMultiple = false,
  className = "",
}: {
  items: FaqItem[];
  allowMultiple?: boolean;
  className?: string;
}) {
  const baseId = useId();
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggle = (idx: number) => {
    setOpenIndices((prev) => {
      const isOpen = prev.includes(idx);
      if (isOpen) {
        return prev.filter((i) => i !== idx);
      }
      return allowMultiple ? [...prev, idx] : [idx];
    });
  };

  return (
    <div className={`divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] ${className}`}>
      {items.map((item, idx) => {
        const isOpen = openIndices.includes(idx);
        const buttonId = `${baseId}-btn-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div key={item.question} className="px-5 py-4 sm:px-6">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(idx)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-display text-base font-semibold text-[var(--text-primary)]">
                {item.question}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[var(--brand-accent)]" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="mt-2.5 pr-6 text-sm leading-relaxed text-[var(--text-secondary)]"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
