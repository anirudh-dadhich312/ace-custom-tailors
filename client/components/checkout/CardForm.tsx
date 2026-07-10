"use client";

import { useForm } from "react-hook-form";
import { CreditCard, User, Calendar, Lock } from "lucide-react";

type CardData = {
  cardNumber: string;
  cardHolderName: string;
  expiryDate: string;
  cvv: string;
  saveCard: boolean;
};

export default function CardForm() {
  const { register, handleSubmit } = useForm<CardData>();

  const onSubmit = (data: CardData) => {
    console.log(data);
  };

  return (
    <section className="w-full">
      <h2 className="mb-4 text-lg font-bold tracking-wide text-[#1A1A1A]">
        CARD DETAILS
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Card Number */}

        <div>
          <label className="font-medium text-[#2C2C2C]">Card Number</label>

          <div className="relative mt-2">
            <input
              {...register("cardNumber")}
              placeholder="1234 5678 9012 3456"
              className="w-full border rounded-md h-12 px-4 pr-10 outline-none focus:border-black"
            />

            <CreditCard
              className="absolute right-3 top-3 text-gray-400"
              size={18}
            />
          </div>
        </div>

        {/* Card Holder Name + Expiry Date */}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="font-medium text-[#2C2C2C]">
              Card Holder Name
            </label>

            <div className="relative mt-2">
              <input
                {...register("cardHolderName")}
                placeholder="Name on card"
                className="w-full border rounded-md h-12 px-4 pr-10 outline-none focus:border-black"
              />

              <User
                className="absolute right-3 top-3 text-gray-400"
                size={18}
              />
            </div>
          </div>

          <div>
            <label className="font-medium text-[#2C2C2C]">Expiry Date</label>

            <div className="relative mt-2">
              <input
                {...register("expiryDate")}
                placeholder="MM / YY"
                className="w-full border rounded-md h-12 px-4 pr-10 outline-none focus:border-black"
              />

              <Calendar
                className="absolute right-3 top-3 text-gray-400"
                size={18}
              />
            </div>
          </div>
        </div>

        {/* CVV */}

        <div className="max-w-[240px]">
          <label className="font-medium text-[#2C2C2C]">CVV</label>

          <div className="relative mt-2">
            <input
              {...register("cvv")}
              placeholder="123"
              className="w-full border rounded-md h-12 px-4 pr-10 outline-none focus:border-black"
            />

            <Lock className="absolute right-3 top-3 text-gray-400" size={18} />
          </div>
        </div>

        {/* Save Card */}

        <label className="flex items-center gap-2 text-sm text-[#2C2C2C]">
          <input type="checkbox" {...register("saveCard")} />
          Save this card for faster checkout
        </label>
      </form>
    </section>
  );
}
