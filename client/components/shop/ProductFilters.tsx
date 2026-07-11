"use client";

import { SlidersHorizontal } from "lucide-react";
import { categories, sizes, colors } from "../../data/shop";
import type { FilterState } from "../../types/shop";
import FilterSection from "./FilterSection";

interface ProductFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  minPrice?: number;
  maxPrice?: number;
}

const emptyFilters = (minPrice: number, maxPrice: number): FilterState => ({
  category: "all",
  priceMin: minPrice,
  priceMax: maxPrice,
  sizes: [],
  colors: [],
});

export default function ProductFilters({
  filters,
  onChange,
  minPrice = 29,
  maxPrice = 1000,
}: ProductFiltersProps) {
  const toggleSize = (id: string) => {
    const next = filters.sizes.includes(id)
      ? filters.sizes.filter((s) => s !== id)
      : [...filters.sizes, id];
    onChange({ ...filters, sizes: next });
  };

  const toggleColor = (id: string) => {
    const next = filters.colors.includes(id)
      ? filters.colors.filter((c) => c !== id)
      : [...filters.colors, id];
    onChange({ ...filters, colors: next });
  };

  return (
    <aside className="w-full max-w-xs rounded-2xl border border-neutral-200 bg-white p-5">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-neutral-700" />
          <span className="text-sm font-semibold text-neutral-900">
            Filter
          </span>
        </div>
        <button
          type="button"
          onClick={() => onChange(emptyFilters(minPrice, maxPrice))}
          className="text-xs font-medium text-[#7C6B29] hover:underline"
        >
          Clear All
        </button>
      </div>

      {/* Categories */}
      <FilterSection title="Categories" defaultOpen>
        <ul className="flex flex-col gap-1">
          {categories.map((cat) => {
            const active = filters.category === cat.id;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => onChange({ ...filters, category: cat.id })}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                    active
                      ? "bg-[#F3EFD9] font-medium text-[#5B5220]"
                      : "text-neutral-600 hover:bg-neutral-50"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="text-xs text-neutral-400">
                    ({cat.count})
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </FilterSection>

      {/* Pattern (placeholder, extend as needed) */}
      <FilterSection title="Pattern">
        <p className="text-sm text-neutral-500">
          Solid, Striped, Checked, Herringbone
        </p>
      </FilterSection>

      {/* Price */}
      <FilterSection title="Price">
        <div className="px-1">
          <div className="relative h-1 w-full rounded-full bg-neutral-200">
            <div
              className="absolute h-1 rounded-full bg-[#7C6B29]"
              style={{
                left: `${((filters.priceMin - minPrice) / (maxPrice - minPrice)) * 100}%`,
                right: `${100 - ((filters.priceMax - minPrice) / (maxPrice - minPrice)) * 100}%`,
              }}
            />
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              value={filters.priceMax}
              onChange={(e) =>
                onChange({ ...filters, priceMax: Number(e.target.value) })
              }
              className="pointer-events-auto absolute inset-0 h-1 w-full cursor-pointer appearance-none bg-transparent accent-[#7C6B29]"
            />
          </div>

          <div className="mt-5 flex items-center gap-3">
            <input
              type="number"
              value={filters.priceMin}
              onChange={(e) =>
                onChange({ ...filters, priceMin: Number(e.target.value) })
              }
              className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-700 focus:outline-none focus:ring-1 focus:ring-[#7C6B29]"
            />
            <span className="text-neutral-400">—</span>
            <input
              type="number"
              value={filters.priceMax}
              onChange={(e) =>
                onChange({ ...filters, priceMax: Number(e.target.value) })
              }
              className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-700 focus:outline-none focus:ring-1 focus:ring-[#7C6B29]"
            />
          </div>
        </div>
      </FilterSection>

      {/* Size */}
      <FilterSection title="Size" defaultOpen>
        <div className="grid grid-cols-4 gap-2">
          {sizes.map((size) => {
            const active = filters.sizes.includes(size.id);
            return (
              <button
                key={size.id}
                type="button"
                onClick={() => toggleSize(size.id)}
                className={`rounded-lg border px-2 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#7C6B29] bg-[#7C6B29] text-white"
                    : "border-neutral-200 text-neutral-600 hover:border-[#7C6B29]"
                }`}
              >
                {size.label}
              </button>
            );
          })}
        </div>
      </FilterSection>

      {/* Colors */}
      <FilterSection title="Colours" defaultOpen>
        <div className="flex flex-wrap gap-3">
          {colors.map((color) => {
            const active = filters.colors.includes(color.id);
            return (
              <button
                key={color.id}
                type="button"
                aria-label={color.label}
                onClick={() => toggleColor(color.id)}
                style={{ backgroundColor: color.hex }}
                className={`h-6 w-6 rounded-full ring-offset-2 transition-shadow ${
                  active ? "ring-2 ring-[#7C6B29]" : "ring-0"
                }`}
              />
            );
          })}
        </div>
      </FilterSection>
    </aside>
  );
}
