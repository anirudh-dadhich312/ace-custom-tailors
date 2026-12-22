"use client";

import Image from "next/image";
import { useState } from "react";
import type { Category } from "@/types";
import { cn } from "@/utils";

interface CategoryShowcaseProps {
  categories: readonly Category[];
}

export function CategoryShowcase({ categories }: CategoryShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-0">
      <ul className="border-t border-white lg:max-w-[519px]">
        {categories.map((category, index) => {
          const isActive = index === activeIndex;
          return (
            <li key={category.name} className="border-b border-[#e8e5dd]/90">
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "flex w-full items-end gap-6 py-5 text-left transition-[padding] duration-300",
                  isActive && "pl-5",
                )}
              >
                <span className="text-[11px] font-medium uppercase leading-4 tracking-[0.16em] text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-display text-[36px] leading-[66px] tracking-[-0.01em] transition-colors sm:text-[44px]",
                    isActive ? "font-medium italic text-gold-600" : "font-medium text-white",
                  )}
                >
                  {category.name}
                </span>
                {isActive && (
                  <span aria-hidden className="font-display text-[30px] font-semibold leading-[34px] text-gold-600">
                    →
                  </span>
                )}
                <span className="ml-auto text-[11px] font-medium uppercase leading-4 tracking-[0.16em] text-white">
                  {category.styles} Styles
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="relative mx-auto aspect-[502/672] w-full max-w-[502px] overflow-hidden rounded-[5px] bg-white/5 lg:mt-[104px] lg:justify-self-center">
        {categories.map((category, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={category.name}
              aria-hidden={!isActive}
              className={cn("absolute inset-0 transition-opacity duration-500", isActive ? "opacity-100" : "opacity-0")}
            >
              {category.image ? (
                <Image
                  src={category.image.src}
                  alt={category.image.alt}
                  fill
                  sizes="(min-width: 1024px) 502px, 100vw"
                  quality={80}
                  className="object-cover"
                />
              ) : (
                <div className="flex size-full items-center justify-center border border-white/10">
                  <span className="font-display text-3xl italic text-white/30">{category.name}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
