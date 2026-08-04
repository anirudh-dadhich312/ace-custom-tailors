// app/checkout/types.ts
import type { IconType } from "react-icons";

export type CheckoutStepId = "shipping" | "delivery" | "payment" | "review";

export interface CheckoutStep {
  id: CheckoutStepId;
  label: string;
  href: string;
}

export type StepStatus = "completed" | "active" | "upcoming";

export type PaymentMethodId =
  | "card"
  | "wallet"
  | "upi"
  | "paypal"
  | "gift-card";

/** A brand mark shown on the right side of a payment method row. */
export interface PaymentBrand {
  /** react-icons component, e.g. FaCcVisa. Omit to render `label` as a plain text badge instead. */
  Icon?: IconType;
  label: string;
  /** Optional brand color applied to the icon/text (e.g. "#1A1F71" for Visa). */
  color?: string;
}

export interface PaymentMethod {
  id: PaymentMethodId;
  title: string;
  description: string;
  Icon: IconType;
  brands: PaymentBrand[];
}

/* ---------------------------------- Order --------------------------------- */

export interface OrderItem {
  id: string;
  // Product slug — the server looks up the authoritative price by this.
  slug?: string;
  name: string;
  fabric: string;
  fit?: string;
  size: string;
  qty: number;
  price: number;
  image: string;
}

export interface OrderTotals {
  subtotal: number;
  discount: number;
  shipping: number;
  taxRate: number;
  tax: number;
  total: number;
}

/* -------------------------------- Card form -------------------------------- */

export interface CardFormValues {
  cardNumber: string;
  cardHolderName: string;
  expiryDate: string;
  cvv: string;
  saveCard: boolean;
}

export type CardFormField = keyof CardFormValues;

/* ------------------------------- Trust badges ------------------------------- */

export interface TrustBadge {
  id: string;
  title: string;
  description: string;
  Icon: IconType;
}