"use client";

import { useState } from "react";
import type { ProductSection } from "../types";

interface ProductAccordionProps {
  sections: ProductSection[];
}

export default function ProductAccordion({ sections }: ProductAccordionProps) {
  const [openId, setOpenId] = useState<ProductSection["id"] | null>(
    sections[0]?.id ?? null,
  );

  return (
    <div className="divide-y divide-neutral-200 rounded-lg border border-neutral-200">
      {sections.map((section) => {
        const isOpen = openId === section.id;
        return (
          <div key={section.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : section.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between px-6 py-4 text-left"
            >
              <span className="font-serif text-lg text-neutral-900">
                {section.title}
              </span>
              <span
                aria-hidden="true"
                className={`flex h-6 w-6 items-center justify-center rounded-full bg-amber-600 text-sm text-white transition-transform ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            {isOpen && (
              <p className="px-6 pb-5 text-sm leading-relaxed text-neutral-600">
                {section.content}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
