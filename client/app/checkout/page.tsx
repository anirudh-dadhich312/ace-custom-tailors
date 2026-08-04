"use client";
import OrderSummary from "@/components/checkout/OrderSummary";
import PaymentMethodList from "@/components/checkout/PaymentMethodList";
import React, { useEffect, useMemo, useState } from "react";
import { ORDER_ITEMS } from "./data/orderSummary";
import type { OrderItem, PaymentMethodId } from "./type";
import CardForm from "@/components/checkout/CardForm";
import BillingForm from "@/components/checkout/BillingForm";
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
  // Billing / shipping
  billingName: string;
  billingEmail: string;
  billingPhone: string;
  billingCountry: string;
  billingAddress1: string;
  billingAddress2: string;
  billingCity: string;
  billingState: string;
  billingPostal: string;
  shipToSame: boolean;
  shippingAddress1: string;
  shippingCity: string;
  shippingPostal: string;
};

// Billing fields that must be filled before the payment step is revealed.
const BILLING_REQUIRED: (keyof CardData)[] = [
  "billingName",
  "billingEmail",
  "billingPhone",
  "billingCountry",
  "billingAddress1",
  "billingCity",
  "billingState",
  "billingPostal",
];

const CheckoutPage = () => {
  const [couponCode, setCouponCode] = useState("");
  const [couponStatus, setCouponStatus] = useState<CouponStatus>("idle");
  const [discount, setDiscount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("card");
  const [step, setStep] = useState<"billing" | "payment">("billing");
  const methods = useForm<CardData>({
    mode: "onChange",
    defaultValues: {
      cardNumber: "",
      cardHolderName: "",
      expiryDate: "",
      cvv: "",
      saveCard: false,
      billingName: "",
      billingEmail: "",
      billingPhone: "",
      billingCountry: "United States",
      billingAddress1: "",
      billingAddress2: "",
      billingCity: "",
      billingState: "",
      billingPostal: "",
      shipToSame: true,
      shippingAddress1: "",
      shippingCity: "",
      shippingPostal: "",
    },
  });
  const router = useRouter();
  const { lines: cartLines, clear: clearCart } = useCart();
  const { user } = useAuth();

  // Prefill billing name/email from the logged-in user.
  useEffect(() => {
    if (user?.username) methods.setValue("billingName", user.username);
    if (user?.email) methods.setValue("billingEmail", user.email);
  }, [user, methods]);

  // Validate billing fields, then reveal the payment step.
  const goToPayment = async () => {
    const ok = await methods.trigger(BILLING_REQUIRED);
    if (ok) {
      setStep("payment");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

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
    setSubmitError("");

    const orderNumber = `ACE-${Date.now().toString().slice(-8)}`;
    try {
      // Persist the order to Strapi. The order MUST be recorded before we
      // confirm — a failed save can never show a success screen.
      const strapiUrl =
        process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
      const res = await fetch(`${strapiUrl}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: {
            orderNumber,
            // From the billing step (prefilled from the logged-in user).
            customerName:
              data.billingName || user?.username || "Guest",
            customerEmail:
              data.billingEmail || user?.email || "guest@acecustomtailors.com",
            customerPhone: data.billingPhone || undefined,
            shippingAddress: {
              line1: data.shipToSame ? data.billingAddress1 : data.shippingAddress1,
              line2: data.billingAddress2 || "",
              city: data.shipToSame ? data.billingCity : data.shippingCity,
              state: data.billingState,
              postalCode: data.shipToSame ? data.billingPostal : data.shippingPostal,
              country: data.billingCountry,
            },
            billingAddress: {
              line1: data.billingAddress1,
              line2: data.billingAddress2 || "",
              city: data.billingCity,
              state: data.billingState,
              postalCode: data.billingPostal,
              country: data.billingCountry,
            },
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
      });

      if (!res.ok) {
        throw new Error(
          "We couldn't place your order. Your card was not charged — please try again.",
        );
      }

      clearCart();
      router.push(`/shop/order-confirmed?order=${orderNumber}`);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong placing your order. Please try again.",
      );
      setIsSubmitting(false);
    }
  });

  return (
    <div className="min-h-screen bg-white">
      {/* <CheckoutStepper currentStep="payment" /> */}

      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-10">
        {/* Step indicator */}
        <div className="mb-8">
          <div className="flex items-center gap-3 text-sm font-semibold">
            <span
              className={
                step === "billing" ? "text-[#9A843A]" : "text-neutral-400"
              }
            >
              1. Billing
            </span>
            <span className="text-neutral-300">→</span>
            <span
              className={
                step === "payment" ? "text-[#9A843A]" : "text-neutral-400"
              }
            >
              2. Payment
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-black tracking-wide text-[#1A1A1A]">
            {step === "billing" ? "BILLING DETAILS" : "PAYMENT DETAILS"}
          </h1>
        </div>

        <FormProvider {...methods}>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_500px]">
            {/* Left column */}
            <div className="flex flex-col gap-8">
              {step === "billing" ? (
                <>
                  <BillingForm />
                  <button
                    type="button"
                    onClick={goToPayment}
                    className="h-12 w-full rounded-md bg-[#1A1A1A] text-sm font-bold uppercase tracking-wide text-white transition hover:bg-neutral-800"
                  >
                    Continue to Payment
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setStep("billing")}
                    className="self-start text-sm font-medium text-[#9A843A] hover:underline"
                  >
                    ← Back to Billing
                  </button>
                  <PaymentMethodList
                    selected={paymentMethod}
                    onChange={setPaymentMethod}
                  />
                  <CardForm />
                  {submitError && (
                    <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-600">
                      {submitError}
                    </p>
                  )}
                  <SecurePaymentCard
                    total={totals.total}
                    isSubmitting={isSubmitting}
                    onPay={submitPayment}
                  />
                </>
              )}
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
        </FormProvider>

        <div className="mt-10">
          <CheckoutTrustBadges />
        </div>
      </main>
    </div>
  );
};

export default CheckoutPage;
