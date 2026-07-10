// app/checkout/utils.ts

import { OrderItem, OrderTotals } from "@/app/checkout/type";

/** Formats a number as USD currency, e.g. 406 -> "$406.00" */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

/** Sums line-item prices (price already represents price * qty per row). */
export function calculateSubtotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

interface TotalsInput {
  items: OrderItem[];
  discount?: number;
  shipping?: number;
  taxRate?: number; // e.g. 0.08 for 8%
}

/** Derives the full order totals breakdown shown in the order summary. */
export function calculateTotals({
  items,
  discount = 0,
  shipping = 0,
  taxRate = 0.08,
}: TotalsInput): OrderTotals {
  const subtotal = calculateSubtotal(items);
  const taxableAmount = Math.max(subtotal - discount, 0);
  const tax = Math.round(taxableAmount * taxRate * 100) / 100;
  const total = Math.round((taxableAmount + tax + shipping) * 100) / 100;

  return { subtotal, discount, shipping, taxRate, tax, total };
}

/** Formats raw digits as "1234 5678 9012 3456", capped at 16 digits. */
export function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

/** Formats raw digits as "MM/YY", capped at 4 digits. */
export function formatExpiryDate(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

/** Restricts input to numeric digits only, capped at a given length. */
export function formatCvv(value: string, maxLength = 4): string {
  return value.replace(/\D/g, "").slice(0, maxLength);
}