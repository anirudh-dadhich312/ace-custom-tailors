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

const COUPONS: Record<string, { type: "percent" | "fixed"; value: number }> = {
  ACE10: { type: "percent", value: 10 },
  ACE20: { type: "percent", value: 20 },
  WELCOME50: { type: "fixed", value: 50 },
};

// Discount for a coupon against a given subtotal, clamped to the subtotal.
function computeDiscount(code: string, subtotal: number): number {
  const rule = COUPONS[code];
  if (!rule) return 0;
  const raw =
    rule.type === "percent"
      ? Math.round(subtotal * (rule.value / 100) * 100) / 100
      : rule.value;
  return Math.min(raw, subtotal);
}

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
  // Store the applied coupon CODE, not a frozen dollar amount — the discount is
  // derived from the live subtotal so it stays correct as the cart changes.
  const [appliedCoupon, setAppliedCoupon] = useState<string>("");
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
  const {
    lines: cartLines,
    clear: clearCart,
    setQuantity: setCartQuantity,
    remove: removeCartLine,
  } = useCart();
  const { user } = useAuth();

  // Track whether the cart was ever non-empty during this checkout session, so
  // that emptying it (via the new remove/quantity controls) shows a proper
  // empty state instead of silently falling back to the sample preview items.
  const [hadItems, setHadItems] = useState(false);
  useEffect(() => {
    if (cartLines.length > 0) setHadItems(true);
  }, [cartLines.length]);
  const cartEmptied = hadItems && cartLines.length === 0;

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
      slug: l.product.slug,
      name: l.product.name,
      // The customer's actual selections (fall back to category only if none).
      fabric: l.fabric ?? l.product.category ?? "",
      fit: l.fit ?? undefined,
      size: l.size ?? "-",
      qty: l.quantity,
      price: l.product.salePrice,
      image: l.product.image || "/images/no_image.jpg",
    }));
  }, [cartLines]);

  // Live subtotal, then a discount derived from the applied coupon against THAT
  // subtotal — so the discount tracks cart changes instead of freezing.
  const rawSubtotal = useMemo(
    () => orderItems.reduce((sum, i) => sum + i.price * i.qty, 0),
    [orderItems],
  );
  const discount = useMemo(
    () => (appliedCoupon ? computeDiscount(appliedCoupon, rawSubtotal) : 0),
    [appliedCoupon, rawSubtotal],
  );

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

  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (!code) return;
    if (!COUPONS[code]) {
      setAppliedCoupon("");
      setCouponStatus("invalid");
      return;
    }
    setAppliedCoupon(code);
    setCouponStatus("applied");
  };

  const submitPayment = methods.handleSubmit(async (data) => {
    // Never place an order for the sample/demo items — require a real cart.
    if (cartLines.length === 0) {
      setSubmitError(
        "Your cart is empty. Add items before placing an order.",
      );
      return;
    }
    setIsSubmitting(true);
    setSubmitError("");

    try {
      // Persist the order to Strapi. The order MUST be recorded before we
      // confirm — a failed save can never show a success screen. Note: the
      // server recomputes subtotal/tax/total, forces paymentStatus, and mints
      // the orderNumber — we don't send (and can't be trusted for) those.
      const strapiUrl =
        process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
      const res = await fetch(`${strapiUrl}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: {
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
            paymentMethod,
            // Server validates the code and computes the discount itself.
            couponCode: appliedCoupon || undefined,
          },
        }),
      });

      if (!res.ok) {
        throw new Error(
          "We couldn't place your order. Your card was not charged — please try again.",
        );
      }

      // Use the server-generated order number for the confirmation.
      const created = await res.json().catch(() => null);
      const orderNumber: string =
        created?.data?.attributes?.orderNumber ||
        created?.data?.orderNumber ||
        `ACE-${Date.now().toString().slice(-8)}`;

      // Stash the real order so the confirmation page shows THIS order (not a
      // hardcoded sample). Keyed by order number; read once on confirmation.
      try {
        sessionStorage.setItem(
          `ace_order_${orderNumber}`,
          JSON.stringify({
            orderNumber,
            email: data.billingEmail || user?.email || "",
            items: orderItems.map((i) => ({
              id: i.id,
              name: i.name,
              size: i.size,
              qty: i.qty,
              price: i.price,
              image: i.image,
            })),
            subtotal: totals.subtotal,
            discount,
            shipping: 0,
            tax: totals.tax,
            total: totals.total,
          }),
        );
      } catch {
        /* ignore storage errors */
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

  // If the customer removed everything at checkout, prompt them back to the shop
  // rather than showing the sample-preview items.
  if (cartEmptied) {
    return (
      <div className="min-h-screen bg-white">
        <main className="mx-auto max-w-2xl px-6 py-24 text-center">
          <h1 className="text-2xl font-bold text-[#1A1A1A]">
            Your cart is empty
          </h1>
          <p className="mt-3 text-[#6B6B6B]">
            You&rsquo;ve removed all items from your order. Add something to
            continue to checkout.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-block rounded-md bg-[#7C6B29] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#665824]"
          >
            Continue Shopping
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* <CheckoutStepper currentStep="payment" /> */}

      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-10">
        {/* Back to cart */}
        <Link
          href="/cart"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#7A7568] transition-colors hover:text-[#1A1A1A]"
        >
          <span aria-hidden>←</span> Back to Cart
        </Link>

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
                    onClick={() => {
                      setSubmitError("");
                      setStep("billing");
                    }}
                    className="self-start text-sm font-medium text-[#9A843A] hover:underline"
                  >
                    ← Back to Billing
                  </button>
                  <PaymentMethodList
                    selected={paymentMethod}
                    onChange={(m) => {
                      setSubmitError("");
                      setPaymentMethod(m);
                    }}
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
                // Editable only for a real cart (not the sample fallback). The
                // orderItems map is 1:1 with cartLines by index.
                editable={cartLines.length > 0}
                onSetQuantity={setCartQuantity}
                onRemove={removeCartLine}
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
