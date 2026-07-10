// app/checkout/hooks/useCheckout.ts
"use client";

import { useMemo, useState } from "react";


import { CardFormField, CardFormValues, PaymentMethodId } from "@/app/checkout/type";
import { calculateTotals, formatCardNumber, formatCvv, formatExpiryDate } from "@/utils/utils";
import { ORDER_ITEMS } from "@/app/checkout/data/orderSummary";

const EMPTY_CARD_FORM: CardFormValues = {
  cardNumber: "",
  cardHolderName: "",
  expiryDate: "",
  cvv: "",
  saveCard: false,
};

type CouponStatus = "idle" | "applied" | "invalid";

export function useCheckout() {
  const [selectedMethod, setSelectedMethod] =
    useState<PaymentMethodId>("card");

  const [cardForm, setCardForm] = useState<CardFormValues>(EMPTY_CARD_FORM);

  const [couponCode, setCouponCode] = useState("");
  const [couponStatus, setCouponStatus] = useState<CouponStatus>("idle");
  const [discount, setDiscount] = useState(89); // pre-applied discount shown in the design

  const [isSubmitting, setIsSubmitting] = useState(false);

  const totals = useMemo(
    () =>
      calculateTotals({
        items: ORDER_ITEMS,
        discount,
        shipping: 0,
        taxRate: 0.08,
      }),
    [discount]
  );

  /** Formats + updates a single card form field by key. */
  const updateCardField = (field: CardFormField, rawValue: string | boolean) => {
    setCardForm((prev) => {
      if (field === "saveCard") {
        return { ...prev, saveCard: Boolean(rawValue) };
      }

      const value = String(rawValue);
      const formatted =
        field === "cardNumber"
          ? formatCardNumber(value)
          : field === "expiryDate"
          ? formatExpiryDate(value)
          : field === "cvv"
          ? formatCvv(value)
          : value;

      return { ...prev, [field]: formatted };
    });
  };

  /** Stub coupon logic — replace with a real API call. */
  const applyCoupon = () => {
    if (!couponCode.trim()) return;

    const isValid = couponCode.trim().toUpperCase() === "ACE10";
    if (isValid) {
      setDiscount(89);
      setCouponStatus("applied");
    } else {
      setCouponStatus("invalid");
    }
  };

  /** Stub submit handler — wire this up to your payment provider. */
  const submitPayment = async () => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      // TODO: integrate real payment processing here.
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    items: ORDER_ITEMS,
    totals,

    selectedMethod,
    setSelectedMethod,

    cardForm,
    updateCardField,

    couponCode,
    setCouponCode,
    couponStatus,
    applyCoupon,

    isSubmitting,
    submitPayment,
  };
}
