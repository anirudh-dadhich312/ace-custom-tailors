"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Product, ProductSelection } from "@/app/shop/[slug]/types";
import type { Product as ShopProduct } from "@/types/shop";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

interface ProductOptionsProps {
  product: Product;
}

export default function ProductOptions({ product }: ProductOptionsProps) {
  const [selection, setSelection] = useState<ProductSelection>({
    fabricId: product.fabrics[0]?.id ?? "",
    size: product.sizes.find((s) => s.available)?.label ?? "",
    fit: product.fits[1]?.type ?? product.fits[0]?.type ?? "modern",
    quantity: 1,
  });
  const [added, setAdded] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const buyingRef = useRef(false);
  const router = useRouter();
  const { add: addToCart } = useCart();

  const rawDiscountPct = product.compareAtPrice
    ? Math.round(
        ((product.compareAtPrice - product.price) / product.compareAtPrice) *
          100,
      )
    : 0;
  // Only treat it as a discount when the saving is genuinely positive — avoids
  // a "You Saved $0 (0%)" badge when compareAtPrice <= price.
  const discountPct = rawDiscountPct > 0 ? rawDiscountPct : null;

  // Map the rich detail-page product to the flat cart/shop shape.
  const toCartProduct = (): ShopProduct => ({
    id: product.id,
    slug: product.slug,
    category: product.category,
    name: product.name,
    image: product.images?.[0] ?? "",
    originalPrice: product.compareAtPrice ?? product.price,
    salePrice: product.price,
  });

  // Resolve the selected fabric/fit ids to readable labels for the cart line.
  const cartOpts = () => {
    const fabricName = product.fabrics.find(
      (f) => f.id === selection.fabricId,
    )?.name;
    const fitLabel = product.fits.find((f) => f.type === selection.fit)?.label;
    return {
      size: selection.size,
      quantity: selection.quantity,
      fabric: fabricName,
      fit: fitLabel,
    };
  };

  function handleAddToCart() {
    addToCart(toCartProduct(), cartOpts());
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleBuyNow() {
    // Guard against a double-click adding the item twice before navigation.
    if (buyingRef.current) return;
    buyingRef.current = true;
    addToCart(toCartProduct(), cartOpts());
    router.push("/checkout");
  }

  return (
    <div>
      <h1 className="font-bebas text-2xl lg:text-5xl text-black">
        {product.name}
      </h1>

      <div className="mt-2 flex items-center gap-3 text-lg">
        {/* Only show the rating strip when there are real reviews — never a
            fabricated star count on a product with 0 reviews. */}
        {product.reviewCount > 0 && (
          <>
            <span className="text-amber-500" aria-hidden="true">
              {"★".repeat(Math.round(product.rating))}
              {"☆".repeat(5 - Math.round(product.rating))}
            </span>
            <span className="text-neutral-500">
              {product.rating} ({product.reviewCount} Reviews)
            </span>
          </>
        )}
        <a
          href="/contact"
          className="text-neutral-500 underline underline-offset-2 hover:text-gold"
        >
          Ask a Question
        </a>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <span className="text-2xl font-semibold text-neutral-900">
          ${Number(product.price ?? 0).toFixed(2)}
        </span>
        {discountPct !== null && (
          <span className="rounded-sm bg-[#DDA905E5] px-3 py-1 text-sm font-semibold text-white">
            You Saved ${(Number(product.compareAtPrice) - Number(product.price ?? 0)).toFixed(0)} (
            {discountPct}%)
          </span>
        )}
      </div>
      {product.compareAtPrice && (
        <p className="text-sm text-neutral-400 line-through">
          ${Number(product.compareAtPrice).toFixed(2)}
        </p>
      )}

      <p className="mt-4 max-w-prose text-sm leading-relaxed text-neutral-600">
        {product.description}
      </p>

      {/* Fabric — only shown when the product has fabric swatches */}
      {product.fabrics.length > 0 && (
      <fieldset className="mt-6">
        <legend className="text-lg font-semibold uppercase tracking-wide text-black">
          Fabric
        </legend>
        {product.fabricLabel && (
          <p className="mt-1 text-sm text-neutral-500">{product.fabricLabel}</p>
        )}
        <div className="mt-3 flex gap-2">
          {product.fabrics.map((fabric) => (
            <button
              key={fabric.id}
              type="button"
              aria-label={fabric.name}
              aria-pressed={selection.fabricId === fabric.id}
              onClick={() =>
                setSelection((prev) => ({ ...prev, fabricId: fabric.id }))
              }
              className={`relative h-20 w-20 overflow-hidden rounded-md border-2 transition
                ${
                  selection.fabricId === fabric.id
                    ? "border-neutral-900"
                    : "border-transparent hover:border-neutral-300"
                }`}
            >
              <Image
                src={fabric.swatchUrl}
                alt={fabric.name}
                fill
                sizes="40px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </fieldset>
      )}

      {/* Size */}
      {product.sizes.length > 0 && (
      <fieldset className="mt-6">
        <div className="flex items-center justify-between">
          <legend className="text-lg font-semibold uppercase tracking-wide text-neutral-900">
            Size
          </legend>
          <button
            type="button"
            onClick={() => setShowSizeGuide((v) => !v)}
            className="text-sm underline underline-offset-2 hover:text-gold"
          >
            {showSizeGuide ? "Hide Size Guide" : "Size Guide"}
          </button>
        </div>

        {showSizeGuide && (
          <div className="mt-3 overflow-x-auto rounded-md border border-neutral-200 bg-neutral-50 p-3">
            <table className="w-full min-w-[420px] text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-200 text-neutral-500">
                  <th className="py-2 pr-4">Size</th>
                  <th className="py-2 pr-4">Chest (in)</th>
                  <th className="py-2 pr-4">Waist (in)</th>
                  <th className="py-2 pr-4">Sleeve (in)</th>
                </tr>
              </thead>
              <tbody className="text-neutral-700">
                {[
                  ["38", "38", "32", "24"],
                  ["40", "40", "34", "24.5"],
                  ["42", "42", "36", "25"],
                  ["44", "44", "38", "25.5"],
                  ["46", "46", "40", "26"],
                  ["48", "48", "42", "26.5"],
                ].map((row) => (
                  <tr key={row[0]} className="border-b border-neutral-100 last:border-0">
                    {row.map((cell, i) => (
                      <td key={i} className="py-1.5 pr-4">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-[11px] text-neutral-500">
              Measurements are approximate. For a bespoke fit,{" "}
              <a href="/book-appointment" className="underline hover:text-gold">
                book a fitting
              </a>
              .
            </p>
          </div>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          {product.sizes.map((size) => (
            <button
              key={size.label}
              type="button"
              disabled={!size.available}
              aria-pressed={selection.size === size.label}
              onClick={() =>
                setSelection((prev) => ({ ...prev, size: size.label }))
              }
              className={`h-10 w-12 rounded-md border text-sm font-medium transition
                ${
                  selection.size === size.label
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-300 text-neutral-700 hover:border-neutral-500"
                }
                ${!size.available ? "cursor-not-allowed opacity-40" : ""}`}
            >
              {size.label}
            </button>
          ))}
        </div>
      </fieldset>
      )}

      {/* Fit */}
      {product.fits.length > 0 && (
      <fieldset className="mt-6">
        <legend className="text-lg font-semibold uppercase tracking-wide text-neutral-900">
          Fit
        </legend>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {product.fits.map((fit) => (
            <button
              key={fit.type}
              type="button"
              aria-pressed={selection.fit === fit.type}
              onClick={() =>
                setSelection((prev) => ({ ...prev, fit: fit.type }))
              }
              className={`rounded-md border px-3 py-2 text-sm font-medium transition
                ${
                  selection.fit === fit.type
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-300 text-neutral-700 hover:border-neutral-500"
                }`}
            >
              {fit.label}
            </button>
          ))}
        </div>
      </fieldset>
      )}

      {/* Actions */}
      <div className="mt-8 flex flex-col gap-3">
        <button
          type="button"
          onClick={handleAddToCart}
          className="rounded-md border border-neutral-300 py-3 text-sm  lg:text-xl font-semibold text-neutral-900 transition hover:border-neutral-500 disabled:opacity-50"
        >
          {added ? "✓ Added to Cart" : "Add to Cart"}
        </button>
        <button
          type="button"
          onClick={handleBuyNow}
          className="rounded-md bg-gold hover:bg-[#665824] py-3 text-sm lg:text-xl font-semibold text-white transition"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
