"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { lines, subtotal, setQuantity, remove, clear } = useCart();

  // Pre-discount estimate (free shipping + 8% tax). Coupons are applied on the
  // checkout page, so the final amount charged there may be LOWER than this if a
  // code is used — the server recomputes the authoritative total at order time.
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + tax;

  return (
    <main className="bg-[#F9F9F9] py-10 lg:py-14">
      <div className="container-site">
        <h1 className="font-bebas text-3xl font-bold text-ink sm:text-4xl">
          Your Cart
        </h1>

        {lines.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-white px-6 py-16 text-center">
            <p className="text-lg font-semibold text-neutral-800">
              Your cart is empty
            </p>
            <p className="mt-2 max-w-sm text-sm text-neutral-500">
              Browse our collection and add items to get started.
            </p>
            <Link
              href="/shop"
              className="mt-6 rounded-md bg-[#7C6B29] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#665824]"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            {/* Line items */}
            <div className="space-y-4">
              {lines.map((line, index) => (
                <div
                  key={`${line.product.id}-${line.size ?? ""}-${line.fabric ?? ""}-${line.fit ?? ""}`}
                  className="flex gap-4 rounded-2xl border border-neutral-200 bg-white p-4"
                >
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                    <Image
                      src={line.product.image || "/images/no_image.jpg"}
                      alt={line.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs uppercase tracking-wide text-neutral-500">
                          {line.product.category}
                        </p>
                        <Link
                          href={`/shop/${line.product.slug}`}
                          className="text-sm font-semibold text-ink hover:text-gold"
                        >
                          {line.product.name}
                        </Link>
                        {line.size && (
                          <p className="mt-0.5 text-xs text-neutral-500">
                            Size: {line.size}
                          </p>
                        )}
                        {line.fabric && (
                          <p className="mt-0.5 text-xs text-neutral-500">
                            Fabric: {line.fabric}
                          </p>
                        )}
                        {line.fit && (
                          <p className="mt-0.5 text-xs text-neutral-500">
                            Fit: {line.fit}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => remove(index)}
                        aria-label="Remove"
                        className="rounded-full p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      {/* Quantity stepper */}
                      <div className="flex items-center rounded-md border border-neutral-200">
                        <button
                          onClick={() =>
                            setQuantity(index, line.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="px-2 py-1.5 text-neutral-600 hover:text-gold"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-8 text-center text-sm font-medium">
                          {line.quantity}
                        </span>
                        <button
                          onClick={() =>
                            setQuantity(index, line.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="px-2 py-1.5 text-neutral-600 hover:text-gold"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-gold">
                        ${(line.product.salePrice * line.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <button
                onClick={clear}
                className="text-sm text-neutral-500 hover:text-red-500"
              >
                Clear cart
              </button>
            </div>

            {/* Order summary */}
            <aside className="h-fit rounded-2xl border border-neutral-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-ink">Order Summary</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-neutral-600">Subtotal</dt>
                  <dd className="font-medium">${subtotal.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-neutral-600">Shipping</dt>
                  <dd className="font-medium">Free</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-neutral-600">Tax (8%)</dt>
                  <dd className="font-medium">${tax.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between border-t border-neutral-200 pt-3 text-base">
                  <dt className="font-semibold text-ink">Estimated Total</dt>
                  <dd className="font-bold text-ink">${total.toFixed(2)}</dd>
                </div>
                <p className="pt-1 text-xs text-neutral-500">
                  Discount codes are applied at checkout.
                </p>
              </dl>

              <Link
                href="/checkout"
                className="mt-6 block rounded-md bg-[#7C6B29] py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#665824]"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/shop"
                className="mt-3 block text-center text-sm text-neutral-500 hover:text-gold"
              >
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
