"use client";
import OrderSummary from "@/components/checkout/OrderSummary";
import PaymentMethodList from "@/components/checkout/PaymentMethodList";
import React, { useMemo, useState } from "react";
import { ORDER_ITEMS, ORDER_TOTALS } from "./data/orderSummary";
import CardForm from "@/components/checkout/CardForm";
import SecurePaymentCard from "@/components/checkout/SecurePaymentCard";
import CheckoutTrustBadges from "@/components/checkout/CheckoutTrustBadges";
import { useRouter } from "next/navigation";
import {calculateTotals} from "@/utils/utils";
import { FormProvider, useForm } from "react-hook-form";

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
  const [discount, setDiscount] = useState(89);
  const [isSubmitting, setIsSubmitting] = useState(false);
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
  const totals = useMemo(
    () =>
      calculateTotals({
        items: ORDER_ITEMS,
        discount,
        shipping: 0,
        taxRate: 0.08,
      }),
    [discount],
  );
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

  const submitPayment = methods.handleSubmit(async (data) => {
    console.log("Payment Data:", data);
  
    setIsSubmitting(true);
  
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
  
      router.push("/shop/order-confirmed");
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
            // selected={selectedMethod}
            // onChange={setSelectedMethod}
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
                total={ORDER_TOTALS.total}
                isSubmitting={isSubmitting}
                onPay={submitPayment}
              />
            </FormProvider>
          </div>

          {/* Right column */}
          <div>
            <OrderSummary
              items={ORDER_ITEMS}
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
