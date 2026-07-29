"use client";

import { useState } from "react";

export interface ColorItem {
  id: number;
  name: string;
  color: string;
}

interface BrowseByColorProps {
  title?: string;
  colors: ColorItem[];
  defaultSelected?: number;
  onColorChange?: (color: ColorItem) => void;
}

export default function BrowseByColor({
  title = "BROWSE BY COLOUR",
  colors,
  defaultSelected = 1,
  onColorChange,
}: BrowseByColorProps) {
  const [selected, setSelected] = useState(defaultSelected);

  const handleSelect = (item: ColorItem) => {
    setSelected(item.id);
    onColorChange?.(item);
  };

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-0">
        {/* Heading */}
        <div className="text-center">
          <h2 className="font-bebas text-[38px] leading-none text-[#171717] lg:text-[48px]">
            {title}
          </h2>

          <div className="mx-auto mt-3 h-[2px] w-[140px] bg-[#9B8538]" />
        </div>

        {/* Color Box */}
        <div className="mt-10 rounded-[2px] bg-white px-6 py-8 shadow-sm lg:px-14">
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
            {colors.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSelect(item)}
                aria-label={item.name}
                className={`flex h-[84px] w-[84px] items-center justify-center rounded-full transition-all duration-200 ${
                  selected === item.id
                    ? "scale-105"
                    : "hover:scale-105"
                }`}
              >
                <span
                  className="block h-[74px] w-[74px] rounded-full border-2 border-[#d8d7d7]"
                  style={{ backgroundColor: item.color }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}