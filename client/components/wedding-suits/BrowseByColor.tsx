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
  // When `selectedName` is provided the component is controlled (used as a
  // filter); otherwise it manages its own highlight state.
  selectedName?: string | null;
  onColorChange?: (color: ColorItem) => void;
}

export default function BrowseByColor({
  title = "BROWSE BY COLOUR",
  colors,
  defaultSelected = 1,
  selectedName,
  onColorChange,
}: BrowseByColorProps) {
  const [selected, setSelected] = useState(defaultSelected);
  const isControlled = selectedName !== undefined;

  const isActive = (item: ColorItem) =>
    isControlled ? selectedName === item.name : selected === item.id;

  const handleSelect = (item: ColorItem) => {
    if (!isControlled) setSelected(item.id);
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
                aria-pressed={isActive(item)}
                title={item.name}
                className={`flex h-[84px] w-[84px] items-center justify-center rounded-full transition-all duration-200 ${
                  isActive(item) ? "scale-105" : "hover:scale-105"
                }`}
              >
                <span
                  className={`block h-[74px] w-[74px] rounded-full border-2 ${
                    isActive(item)
                      ? "border-[#9B8538] ring-2 ring-[#9B8538] ring-offset-2"
                      : "border-[#d8d7d7]"
                  }`}
                  style={{ backgroundColor: item.color }}
                />
              </button>
            ))}
          </div>

          {isControlled && selectedName && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() =>
                  onColorChange?.(
                    colors.find((c) => c.name === selectedName) ?? colors[0],
                  )
                }
                className="text-sm font-medium text-[#9B8538] underline underline-offset-2"
              >
                Clear colour filter ({selectedName})
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}