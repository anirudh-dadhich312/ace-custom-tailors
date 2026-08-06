"use client";

import { useFormContext } from "react-hook-form";
import { CreditCard, User, Calendar, Lock } from "lucide-react";
import {
  calculateTotals,
  formatCardNumber,
  formatCvv,
  formatExpiryDate,
} from "@/utils/utils";
export type CardData = {
  cardNumber: string;
  cardHolderName: string;
  expiryDate: string;
  cvv: string;
  saveCard: boolean;
};

export default function CardForm() {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
  } = useFormContext<CardData>();
  // Coerce to "" so these stay controlled from first render (watch is undefined
  // initially without defaultValues → React uncontrolled→controlled warning).
  const cardNumber = watch("cardNumber") ?? "";
  const expiryDate = watch("expiryDate") ?? "";
  const cvv = watch("cvv") ?? "";
  return (
    <section className="w-full">
      <h2 className="mb-4 text-lg font-bold tracking-wide text-[#1A1A1A]">
        CARD DETAILS
      </h2>

      <div className="space-y-6">
        <div>
          <label className="font-medium text-[#2C2C2C]">Card Number</label>

          <div className="relative mt-2">
            <input
              {...register("cardNumber", {
                required: "Card number is required",
                validate: (value) =>
                  value.replace(/\s/g, "").length === 16 ||
                  "Card number must be 16 digits",
              })}
              value={cardNumber}
              onChange={(e) =>
                setValue("cardNumber", formatCardNumber(e.target.value), {
                  shouldValidate: true,
                })
              }
              placeholder="1234 5678 9012 3456"
              // className={`w-full h-12 rounded-md border px-4 pr-10 ${
              //   errors.cardNumber ? "border-red-500" : "focus:border-black"
              // }`}
               className="w-full rounded-md border border-[#E7E2D5] bg-white px-4 py-3 pr-10 text-sm text-[#1A1A1A] placeholder:text-[#B3AD9C] focus:border-[#B79A5D] focus:outline-none focus:ring-1 focus:ring-[#B79A5D]"
            />

            {errors.cardNumber && (
              <p className="mt-1 text-sm text-red-500">
                {errors.cardNumber.message}
              </p>
            )}

            <CreditCard
              size={18}
              className="absolute right-3 top-3 text-gray-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label className="font-medium text-[#2C2C2C]">
              Card Holder Name
            </label>

            <div className="relative mt-2">
              <input
                {...register("cardHolderName", {
                  required: "Card holder name is required",
                  minLength: {
                    value: 3,
                    message: "Enter a valid name",
                  },
                })}
                placeholder="Name on card"
                // className={`w-full h-12 rounded-md border px-4 pr-10 ${
                //   errors.cardHolderName
                //     ? "border-red-500"
                //     : "focus:border-black"
                // }`}
                className="w-full rounded-md border border-[#E7E2D5] bg-white px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#B3AD9C] focus:border-[#B79A5D] focus:outline-none focus:ring-1 focus:ring-[#B79A5D]"
              />

              {errors.cardHolderName && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.cardHolderName.message}
                </p>
              )}

              <User
                size={18}
                className="absolute right-3 top-3 text-gray-400"
              />
            </div>
          </div>

          <div>
            <label className="font-medium text-[#2C2C2C]">Expiry Date</label>

            <div className="relative mt-2">
              <input
                {...register("expiryDate", {
                  required: "Expiry date is required",
                  validate: (value) => {
                    const m = /^(0[1-9]|1[0-2])\s*\/\s*(\d{2})$/.exec(
                      value ?? "",
                    );
                    if (!m) return "Use MM / YY";
                    const month = Number(m[1]);
                    const year = 2000 + Number(m[2]);
                    const now = new Date();
                    // Valid through the last day of the expiry month.
                    const expiry = new Date(year, month, 0, 23, 59, 59);
                    return expiry >= now || "Card has expired";
                  },
                })}
                value={expiryDate}
                onChange={(e) =>
                  setValue("expiryDate", formatExpiryDate(e.target.value), {
                    shouldValidate: true,
                  })
                }
                placeholder="MM / YY"
                // className={`w-full h-12 rounded-md border px-4 pr-10 ${
                //   errors.cardHolderName
                //     ? "border-red-500"
                //     : "focus:border-black"
                // }`}
                className="w-full rounded-md border border-[#E7E2D5] bg-white px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#B3AD9C] focus:border-[#B79A5D] focus:outline-none focus:ring-1 focus:ring-[#B79A5D]"
              />

              {errors.expiryDate && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.expiryDate.message}
                </p>
              )}

              <Calendar
                size={18}
                className="absolute right-3 top-3 text-gray-400"
              />
            </div>
          </div>
        </div>

        <div className="max-w-[240px]">
          <label className="font-medium text-[#2C2C2C]">CVV</label>

          <div className="relative mt-2">
            <input
              {...register("cvv", {
                required: "CVV is required",
                minLength: {
                  value: 3,
                  message: "Minimum 3 digits",
                },
                maxLength: {
                  value: 4,
                  message: "Maximum 4 digits",
                },
              })}
              value={cvv}
              onChange={(e) =>
                setValue("cvv", formatCvv(e.target.value), {
                  shouldValidate: true,
                })
              }
              placeholder="123"
              // className={`w-full h-12 rounded-md border px-4 pr-10 ${
              //   errors.cvv
              //     ? "border-red-500"
              //     : "focus:border-black"
              // }`}
              className="w-full rounded-md border border-[#E7E2D5] bg-white px-4 py-3 pr-10 text-sm text-[#1A1A1A] placeholder:text-[#B3AD9C] focus:border-[#B79A5D] focus:outline-none focus:ring-1 focus:ring-[#B79A5D]"
            />

            {errors.cvv && (
              <p className="mt-1 text-sm text-red-500">{errors.cvv.message}</p>
            )}

            <Lock size={18} className="absolute right-3 top-3 text-gray-400" />
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-[#2C2C2C]">
          <input 
          type="checkbox" 
          {...register("saveCard")} 
          className="h-4 w-4 rounded border-[#C9C2AE] text-[#B79A5D] focus:ring-[#B79A5D]"

          />
          Save this card for faster checkout
        </label>
      </div>
    </section>
  );
}
