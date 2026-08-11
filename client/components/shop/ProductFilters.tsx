"use client";

import { SlidersHorizontal } from "lucide-react";
import type { FilterState, Product } from "../../types/shop";
import FilterSection from "./FilterSection";

interface ProductFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  products: Product[]; // live products — filter options are derived from these
  minPrice?: number;
  maxPrice?: number;
  allLabel?: string;
}

const emptyFilters = (minPrice: number, maxPrice: number): FilterState => ({
  category: "all",
  priceMin: minPrice,
  priceMax: maxPrice,
  sizes: [],
  colors: [],
  patterns: [],
});

// Small human label for a hex value (falls back to the hex itself). Covers the
// live catalog palette so swatch tooltips/labels read as colour names.
const HEX_LABELS: Record<string, string> = {
  "#1a1a1a": "Black",
  "#111111": "Black",
  "#050507": "Black",
  "#0f172a": "Navy",
  "#1f2a44": "Navy",
  "#1a237e": "Navy",
  "#17148d": "Royal Blue",
  "#3a2f2a": "Brown",
  "#8a5a2b": "Brown",
  "#764634": "Brown",
  "#6b7280": "Grey",
  "#9798a3": "Grey",
  "#5a2e2e": "Maroon",
  "#5c2a34": "Burgundy",
  "#3f5a3a": "Olive",
  "#5c7530": "Olive",
  "#f5f2ea": "Beige",
  "#f0d9b0": "Beige",
};

export default function ProductFilters({
  filters,
  onChange,
  products,
  minPrice = 29,
  maxPrice = 1000,
  allLabel = "All Suits",
}: ProductFiltersProps) {
  // --- Derive filter options from the live product set --------------------
  const categoryCounts = new Map<string, number>();
  const sizeSet = new Set<string>();
  const colorSet = new Set<string>();
  const patternSet = new Set<string>();

  for (const p of products) {
    if (p.category) {
      categoryCounts.set(p.category, (categoryCounts.get(p.category) ?? 0) + 1);
    }
    (p.sizes ?? []).forEach((s) => sizeSet.add(s));
    (p.colors ?? []).forEach((c) => colorSet.add(c));
    if (p.pattern) patternSet.add(p.pattern);
  }

  const categories = [
    { id: "all", label: allLabel, count: products.length },
    ...Array.from(categoryCounts.entries()).map(([label, count]) => ({
      id: label,
      label,
      count,
    })),
  ];
  const sizes = Array.from(sizeSet);
  const colors = Array.from(colorSet);
  const patterns = Array.from(patternSet);

  const toggle = (key: "sizes" | "colors" | "patterns", val: string) => {
    const cur = filters[key];
    const next = cur.includes(val)
      ? cur.filter((v) => v !== val)
      : [...cur, val];
    onChange({ ...filters, [key]: next });
  };

  return (
    <aside className="w-full max-w-xs rounded-2xl border border-neutral-200 bg-white p-5">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-neutral-700" />
          <span className="text-sm font-semibold text-neutral-900">Filter</span>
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
                  <span className="text-xs text-neutral-400">({cat.count})</span>
                </button>
              </li>
            );
          })}
        </ul>
      </FilterSection>

      {/* Pattern */}
      {patterns.length > 0 && (
        <FilterSection title="Pattern">
          <div className="flex flex-col gap-1">
            {patterns.map((pat) => {
              const active = filters.patterns.includes(pat);
              return (
                <button
                  key={pat}
                  type="button"
                  onClick={() => toggle("patterns", pat)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors ${
                    active
                      ? "bg-[#F3EFD9] font-medium text-[#5B5220]"
                      : "text-neutral-600 hover:bg-neutral-50"
                  }`}
                >
                  <span
                    className={`h-3.5 w-3.5 rounded border ${
                      active
                        ? "border-[#7C6B29] bg-[#7C6B29]"
                        : "border-neutral-300"
                    }`}
                  />
                  {pat}
                </button>
              );
            })}
          </div>
        </FilterSection>
      )}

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
      {sizes.length > 0 && (
        <FilterSection title="Size" defaultOpen>
          <div className="grid grid-cols-4 gap-2">
            {sizes.map((size) => {
              const active = filters.sizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggle("sizes", size)}
                  className={`rounded-lg border px-2 py-2 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#7C6B29] bg-[#7C6B29] text-white"
                      : "border-neutral-200 text-neutral-600 hover:border-[#7C6B29]"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </FilterSection>
      )}

      {/* Colours */}
      {colors.length > 0 && (
        <FilterSection title="Colours" defaultOpen>
          <div className="flex flex-wrap gap-3">
            {colors.map((hex) => {
              const active = filters.colors.includes(hex);
              return (
                <button
                  key={hex}
                  type="button"
                  aria-label={HEX_LABELS[hex.toLowerCase()] ?? hex}
                  title={HEX_LABELS[hex.toLowerCase()] ?? hex}
                  onClick={() => toggle("colors", hex)}
                  style={{ backgroundColor: hex }}
                  className={`h-6 w-6 rounded-full border border-neutral-200 ring-offset-2 transition-shadow ${
                    active ? "ring-2 ring-[#7C6B29]" : "ring-0"
                  }`}
                />
              );
            })}
          </div>
        </FilterSection>
      )}
    </aside>
  );
}
