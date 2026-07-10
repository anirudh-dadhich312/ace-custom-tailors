"use client";
import OrderSummary from "@/components/checkout/OrderSummary";
import PaymentMethodList from "@/components/checkout/PaymentMethodList";
import React, { useState } from "react";
import { ORDER_ITEMS, ORDER_TOTALS } from "./data/orderSummary";
import CardForm from "@/components/checkout/CardForm";
import SecurePaymentCard from "@/components/checkout/SecurePaymentCard";
import CheckoutTrustBadges from "@/components/checkout/CheckoutTrustBadges";
import Image from "next/image";
// const {
//   selectedMethod,
//   setSelectedMethod,
// } = useCheckout();
type CouponStatus = "idle" | "applied" | "invalid";
const TRUST_BADGES = [
  {
    title: "FREE SHIPPING",
    body: "Free shipping on all US order or order above $200.",
    icon: "/images/custom-made/icons/Shopicon.svg",
  },
  {
    title: "30 DAYS RETURN",
    body: "Simply return it within 30 days for an exchange.",
    icon: "/images/custom-made/icons/Group 1590.svg",
  },
  {
    title: "100% PAYMENT SECURE",
    body: "We ensure secure payment with PEV",
    icon: "/images/custom-made/icons/Group 1596.svg",
  },
  {
    title: "24/7 CUSTOMER SUPPORT",
    body: "Always here to answer your questions.",
    icon: "/images/custom-made/icons/Group 1590.svg",
  },
] as const;
const CheckoutPage = () => {
  const [couponCode, setCouponCode] = useState("");
  const [couponStatus, setCouponStatus] = useState<CouponStatus>("idle");
  const [discount, setDiscount] = useState(89);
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
            // selected={selectedMethod}
            // onChange={setSelectedMethod}
            />

            {/* {selectedMethod === "card" && ( */}
            <CardForm
            // values={cardForm}
            // onFieldChange={updateCardField}
            />
            {/* )} */}
            <SecurePaymentCard
              total={ORDER_TOTALS.total}
              // isSubmitting={isSubmitting}
              // onPay={submitPayment}
            />
          </div>

          {/* Right column */}
          <div>
            <OrderSummary
              items={ORDER_ITEMS}
              totals={ORDER_TOTALS}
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
