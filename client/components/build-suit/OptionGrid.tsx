"use client";

import { useState } from "react";
import OptionCard from "./OptionCard";

interface Option {
  id: number;
  title: string;
  image: string;
}

interface Props {
  currentStep: number;
  title: string;
  subtitle: string;
  options: Option[];
}

export default function OptionGrid({
  currentStep,
  title,
  subtitle,
  options,
}: Props) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <>
      {/* Top Heading */}
      <h2 className="mb-8 text-center font-bebas text-[20px] uppercase leading-none text-[#171717] sm:text-[24px] lg:mb-12">
        CHOOSE YOUR SUIT STYLE
      </h2>

      {/* Step Heading */}
      <div className="mb-8 lg:mb-10">
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="font-roboto text-[16px] font-bold text-[#9B8538] sm:text-[18px]">
            {String(currentStep).padStart(2, "0")}
          </span>

          <h3 className="text-[18px] font-semibold text-[#171717] sm:text-[22px] lg:text-[28px]">
            {title}
          </h3>
        </div>

        <p className="mt-2 ml-0 text-[13px] text-[#666] sm:ml-[34px] lg:mt-3 lg:ml-[37px]">
          {subtitle}
        </p>
      </div>

      {/* Options */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {options.map((item) => (
          <OptionCard
            key={item.id}
            image={item.image}
            title={item.title}
            selected={selected === item.id}
            onClick={() => setSelected(item.id)}
          />
        ))}
      </div>

      {/* Next Button */}
      <div className="mt-10 flex justify-center lg:mt-14">
        <button className="h-[44px] w-full max-w-[220px] bg-[#7D702B] px-6 text-sm font-medium text-white transition hover:bg-[#87742f] sm:w-[180px] lg:h-[30px] lg:w-[144px] lg:text-base">
          Next Step →
        </button>
      </div>
    </>
  );
}