"use client";

import { ChevronDown } from "lucide-react";

export interface SidebarCategory {
  name: string;
  count: number;
}

export interface SidebarColor {
  name: string;
  value: string;
}

interface AccessoriesSidebarProps {
  categories: SidebarCategory[];
  colors: SidebarColor[];

  selectedCategory: string;
  selectedColors: string[];

  onCategoryChange: (category: string) => void;
  onColorToggle: (color: string) => void;
  onClear: () => void;
}

export default function AccessoriesSidebar({
  categories,
  colors,
  selectedCategory,
  selectedColors,
  onCategoryChange,
  onColorToggle,
  onClear,
}: AccessoriesSidebarProps) {
  return (
    <aside className="w-full rounded border border-[#E6E6E6] bg-white p-6 lg:w-[260px]">
      {/* Categories */}
      <h2 className="text-[16px] font-semibold text-[#171717]">
        Categories
      </h2>

      <div className="mt-5 space-y-3">
        {categories.map((item) => {
          const active = selectedCategory === item.name;

          return (
            <button
              key={item.name}
              onClick={() => onCategoryChange(item.name)}
              className={`flex w-full items-center justify-between text-left text-[14px] transition
                ${
                  active
                    ? "font-semibold text-[#8F7B2F]"
                    : "text-[#555555] hover:text-black"
                }`}
            >
              <span>{item.name}</span>
              <span>{item.count}</span>
            </button>
          );
        })}
      </div>

      <div className="my-8 h-px bg-[#ECECEC]" />

      {/* Filter */}
      <h2 className="text-[16px] font-semibold text-[#171717]">
        Filter By
      </h2>

      {/* Colors */}
      <div className="mt-6">
        <button className="flex w-full items-center justify-between">
          <span className="text-[14px] font-medium text-[#171717]">
            Color
          </span>

          <ChevronDown size={16} />
        </button>

        <div className="mt-4 flex flex-wrap gap-3">
          {colors.map((color) => {
            const active = selectedColors.includes(color.name);

            return (
              <button
                key={color.name}
                type="button"
                title={color.name}
                onClick={() => onColorToggle(color.name)}
                className={`h-5 w-5 rounded-full border-2 transition
                  ${
                    active
                      ? "scale-110 border-[#8F7B2F]"
                      : "border-[#DDDDDD]"
                  }`}
                style={{
                  backgroundColor: color.value,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Material */}
      <div className="mt-6 border-t pt-5">
        <button className="flex w-full items-center justify-between">
          <span className="text-[14px] font-medium">
            Material
          </span>

          <ChevronDown size={16} />
        </button>
      </div>

      {/* Price */}
      <div className="mt-6 border-t pt-5">
        <button className="flex w-full items-center justify-between">
          <span className="text-[14px] font-medium">
            Price
          </span>

          <ChevronDown size={16} />
        </button>
      </div>

      {/* Occasion */}
      <div className="mt-6 border-t pt-5">
        <button className="flex w-full items-center justify-between">
          <span className="text-[14px] font-medium">
            Occasion
          </span>

          <ChevronDown size={16} />
        </button>
      </div>

      {/* Pattern */}
      <div className="mt-6 border-t pt-5">
        <button className="flex w-full items-center justify-between">
          <span className="text-[14px] font-medium">
            Pattern
          </span>

          <ChevronDown size={16} />
        </button>
      </div>

      <button
        onClick={onClear}
        className="mt-8 w-full rounded border border-[#D7D7D7] py-2 text-[13px] font-medium transition hover:bg-[#F5F5F5]"
      >
        Clear All
      </button>
    </aside>
  );
}