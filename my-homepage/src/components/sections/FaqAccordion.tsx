"use client";

import { useState } from "react";
import type { FaqItem } from "@/types";
import { cn } from "@/utils";

interface FaqAccordionProps {
  items: readonly FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <ul className="border-t border-ink">
      {items.map((item, index) => {
        const isOpen = index === openIndex;
        return (
          <li key={item.question} className={cn("border-b", isOpen ? "border-ink" : "border-n-200")}>
            <h3>
              <button
                type="button"
                id={`faq-trigger-${index}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className={cn("font-display text-2xl font-medium leading-9 transition-colors sm:text-[28px]", isOpen && "text-gold-600")}>
                  {item.question}
                </span>
                <span aria-hidden className={cn("text-2xl font-light leading-none", isOpen ? "text-gold-600" : "text-ink")}>
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            {/* Row height animates between 0fr and 1fr so the panel opens smoothly */}
            <div
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-trigger-${index}`}
              className={cn("grid transition-[grid-template-rows] duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
              <div className="overflow-hidden">
                <p className="pb-6 text-[15px] leading-6 text-n-600">{item.answer}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
