"use client";

import { CalendarDays } from "lucide-react";
import Link from "next/link";

const measurements = [
  { label: "Chest", value: "40 IN" },
  { label: "Waist", value: "34 IN" },
  { label: "Shoulder", value: "18 IN" },
  { label: "Sleeve Length", value: "25 IN" },
  { label: "Neck", value: "15 IN" },
  { label: "Hip", value: "41 IN" },
  { label: "Height", value: `5'11"` },
];

export default function MeasurementsStep() {
  return (
    <>
      {/* Heading */}
      <div className="mb-8 text-center sm:mb-10 lg:mb-12">
        <h2 className="font-bebas text-[22px] uppercase text-[#171717] sm:text-[24px] lg:text-[28px]">
          CHOOSE YOUR SUIT STYLE
        </h2>
      </div>

      <div className="mx-auto w-full max-w-[760px]">
        {/* Step Heading */}
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center gap-4 sm:gap-5">
            <span className="text-[16px] font-bold text-[#9B8538] sm:text-[18px]">
              07
            </span>

            <h3 className="text-[16px] font-bold text-[#171717] sm:text-[18px]">
              Measurements
            </h3>
          </div>

          <p className="mt-3 ml-8 text-[12px] text-[#555] sm:ml-[40px]">
            Enter your measurements.
          </p>
        </div>

        {/* Measurements Grid */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 lg:gap-y-8 ">
          {measurements.map((item) => (
            <div key={item.label}>
              <p className="mb-3 text-[10px] text-[#171717] sm:text-[15px] lg:text-[12px]">
                {item.label}
              </p>

              <div
                className="
                  flex
                  h-[40px]
                  w-full
                  max-w-[95px]
                  items-center
                  justify-center
                  border
                  border-[#D8D8D8]
                  text-[15px]
                  font-bold
                  sm:h-[43px]
                  sm:text-[17px]
                  lg:text-[16px]
                "
              >
                {item.value}
              </div>
            </div>
          ))}

          {/* Appointment Button */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 flex items-end ">
           <Link href="/contact"> <button
              className="
                flex
                h-[45px]
                w-full
                items-center
                gap-3
                bg-[#1E2633]
                 px-4
                text-white
                transition
                hover:bg-[#2A3444]
                lg:h-[45px]
                lg:w-[180px]
              "
            >
              <CalendarDays size={18} />

              <span className="text-left text-[12px] leading-4 whitespace-nowrap">
                Book Measurement
                <br />
                Appointment
              </span>
            </button>
          </Link>
          </div>
        </div>

        {/* Next Button */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <button
            className="
              h-[38px]
              w-[160px]
              bg-[#7D702B]
              text-[14px]
              font-medium
              text-white
              transition
              hover:bg-[#88742f]
            "
          >
            Next Step →
          </button>
        </div>
      </div>
    </>
  );
}