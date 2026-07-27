"use client";
import OrderSummary from "@/components/checkout/OrderSummary";
import PaymentMethodList from "@/components/checkout/PaymentMethodList";
import React, { useMemo, useState } from "react";
import { ORDER_ITEMS } from "./data/orderSummary";
import type { OrderItem, PaymentMethodId } from "./type";
import CardForm from "@/components/checkout/CardForm";
import SecurePaymentCard from "@/components/checkout/SecurePaymentCard";
import CheckoutTrustBadges from "@/components/checkout/CheckoutTrustBadges";
import { useRouter } from "next/navigation";
import { calculateTotals } from "@/utils/utils";
import { FormProvider, useForm } from "react-hook-form";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

type CouponStatus = "idle" | "applied" | "invalid";

export type CardData = {
  cardNumber: string;
  cardHolderName: string;
  expiryDate: string;
  cvv: string;
  saveCard: boolean;
};

const CheckoutPage = () => {
  const [couponCode, setCouponCode] = useState("");
  const [couponStatus, setCouponStatus] = useState<CouponStatus>("idle");
  const [discount, setDiscount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("card");
  const methods = useForm<CardData>({
    mode: "onChange",
    defaultValues: {
      cardNumber: "",
      cardHolderName: "",
      expiryDate: "",
      cvv: "",
      saveCard: false,
    },
  });
  const router = useRouter();
  const { lines: cartLines, clear: clearCart } = useCart();
  const { user } = useAuth();

  // Use the real cart; fall back to the sample items only if the cart is empty
  // (so the demo/checkout preview never shows an empty screen).
  const orderItems: OrderItem[] = useMemo(() => {
    if (cartLines.length === 0) return ORDER_ITEMS;
    return cartLines.map((l) => ({
      id: l.product.id,
      name: l.product.name,
      fabric: l.product.category ?? "",
      size: l.size ?? "-",
      qty: l.quantity,
      price: l.product.salePrice,
      image: l.product.image || "/images/no_image.jpg",
    }));
  }, [cartLines]);

  const totals = useMemo(
    () =>
      calculateTotals({
        items: orderItems,
        discount,
        shipping: 0,
        taxRate: 0.08,
      }),
    [discount, orderItems],
  );
  // Real coupon rules computed against the current subtotal.
  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (!code) return;

    const COUPONS: Record<string, { type: "percent" | "fixed"; value: number }> = {
      ACE10: { type: "percent", value: 10 },
      ACE20: { type: "percent", value: 20 },
      WELCOME50: { type: "fixed", value: 50 },
    };

    const rule = COUPONS[code];
    if (!rule) {
      setDiscount(0);
      setCouponStatus("invalid");
      return;
    }

    const computed =
      rule.type === "percent"
        ? Math.round(totals.subtotal * (rule.value / 100) * 100) / 100
        : rule.value;
    // Never discount more than the subtotal.
    setDiscount(Math.min(computed, totals.subtotal));
    setCouponStatus("applied");
  };

  const submitPayment = methods.handleSubmit(async (data) => {
    setIsSubmitting(true);

    const orderNumber = `ACE-${Date.now().toString().slice(-8)}`;
    try {
      // Persist the order to Strapi (non-fatal: still confirm on failure so the
      // demo flow never dead-ends).
      const strapiUrl =
        process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
      await fetch(`${strapiUrl}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: {
            orderNumber,
            // Tie the order to the logged-in user (falls back to the card
            // holder name / guest when not authenticated).
            customerName:
              user?.username ||
              data.cardHolderName ||
              "Guest",
            customerEmail: user?.email || "guest@acecustomtailors.com",
            customerPhone: undefined,
            items: orderItems,
            subtotal: totals.subtotal,
            shippingFee: 0,
            tax: totals.tax,
            total: totals.total,
            paymentMethod,
            paymentStatus: "paid",
            orderStatus: "placed",
          },
        }),
      }).catch(() => {
        /* non-fatal — proceed to confirmation regardless */
      });

      clearCart();
      router.push(`/shop/order-confirmed?order=${orderNumber}`);
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <div className="min-h-screen bg-white">
      {/* <CheckoutStepper currentStep="payment" /> */}

      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-10">
        <div className="mb-8">
          <h1 className="text-3xl font-black tracking-wide text-[#1A1A1A]">
            PAYMENT DETAILS
          </h1>
          <p className="mt-1.5 text-sm text-[#7A7568]">
            Complete your purchase by providing your payment details.
          </p>
          <legend className="mt-4 text-lg font-bold tracking-wide text-[#1A1A1A]">
            CHOOSE PAYMENT METHOD
          </legend>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_500px]">
          {/* Left column */}
          <div className="flex flex-col gap-8">
            <PaymentMethodList
              selected={paymentMethod}
              onChange={setPaymentMethod}
            />
            {/* {selectedMethod === "card" && ( */}
            {/* <CardForm 
            values={cardForm} 
            onFieldChange={updateCardField}
            />
    
            <SecurePaymentCard
              total={ORDER_TOTALS.total}
              isSubmitting={isSubmitting}
              onPay={submitPayment}
            /> */}
            <FormProvider {...methods}>
              <CardForm />

              <SecurePaymentCard
                total={totals.total}
                isSubmitting={isSubmitting}
                onPay={submitPayment}
              />
            </FormProvider>
          </div>

          {/* Right column */}
          <div>
            <OrderSummary
              items={orderItems}
              totals={totals}
              couponCode={couponCode}
              onCouponChange={setCouponCode}
              onApplyCoupon={applyCoupon}
              couponStatus={couponStatus}
            />
          </div>
        </div>

        <div className="mt-10">
          <CheckoutTrustBadges />
        </div>
      </main>
    </div>
  );
};

export default CheckoutPage;
