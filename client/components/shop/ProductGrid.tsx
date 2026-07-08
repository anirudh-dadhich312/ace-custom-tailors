"use client";

import ProductCard from "./ProductCard";
import type { Product } from "../../types/shop";

interface ProductGridProps {
  products: Product[];
  onQuickAdd?: (product: Product) => void;
  onToggleFavorite?: (product: Product) => void;
}

export default function ProductGrid({
  products,
  onQuickAdd,
  onToggleFavorite,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 py-24 text-center">
        <p className="text-sm font-medium text-neutral-700">
          No suits match your filters
        </p>
        <p className="mt-1 text-sm text-neutral-400">
          Try clearing a filter or adjusting the price range.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products?.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onQuickAdd={onQuickAdd}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
