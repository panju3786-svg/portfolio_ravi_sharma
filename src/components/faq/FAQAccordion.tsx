"use client";

import React, { useId, useState } from "react";
import { Locale, TranslationDictionary } from "@/i18n/types";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQAccordionProps {
  locale: Locale;
  dict: TranslationDictionary;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ dict }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {dict.faqSection.items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        const triggerId = `${baseId}-trigger-${idx}`;

        return (
          <div
            key={idx}
            className="overflow-hidden rounded-xl border border-border bg-surface shadow-card"
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors duration-200 hover:bg-surface-muted/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:px-6"
              >
                <span className="flex items-start gap-2.5 font-serif text-base font-bold text-primary sm:text-lg">
                  <HelpCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong"
                    aria-hidden="true"
                  />
                  <span>{item.question}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-200 ${
                    isOpen
                      ? "rotate-180 bg-primary text-background"
                      : "bg-surface-muted text-primary"
                  }`}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>
            </h3>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="border-t border-border bg-background/60 px-4 pb-5 pt-3 text-sm leading-[1.8] text-muted sm:px-6 sm:text-base"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
