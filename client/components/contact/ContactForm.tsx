"use client";

import { Mail, ChevronDown, Phone } from "lucide-react";
export default function ContactForm() {
  return (
    <div className="relative w-full max-w-[601px]">
      {/* Divider */}
      <div className="absolute -left-10 top-0 hidden h-full border-l border-[#CFC7B5] lg:block">
        <span className="absolute -left-[5px] top-0 h-[8px] w-[8px] rotate-45 bg-[#9A843A]" />
      </div>

      <form className="space-y-5">
        {/* Row 1 */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-[61px] md:gap-y-6">
          <div>
            <label className="mb-2 block font-roboto text-[15px] font-semibold text-[#2C2C2C] lg:text-[16px]">
              Full Name*
            </label>

            <input
              type="text"
              placeholder="Enter Your First Name"
              className="h-[52px] w-full rounded-[3px] border border-[#D8D8D8] px-4 text-[14px] outline-none placeholder:text-[#B5B5B5] focus:border-[#9A843A] md:w-[270px]"
            />
          </div>

          <div>
            <label className="mb-2 block font-roboto text-[15px] font-semibold text-[#2C2C2C] lg:text-[16px]">
              ZIP Code
            </label>

            <input
              type="text"
              placeholder="Zip Code"
              className="h-[52px] w-full rounded-[3px] border border-[#D8D8D8] px-4 text-[14px] outline-none placeholder:text-[#B5B5B5] focus:border-[#9A843A] md:w-[270px]"
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-[61px] md:gap-y-6">
          <div>
            <label className="mb-2 block font-roboto text-[15px] font-semibold text-[#2C2C2C] lg:text-[16px]">
              Gift Code*
            </label>

            <input
              type="text"
              placeholder="Enter Your First Name"
              className="h-[52px] w-full rounded-[3px] border border-[#D8D8D8] px-4 text-[14px] outline-none placeholder:text-[#B5B5B5] focus:border-[#9A843A] md:w-[270px]"
            />
          </div>

          <div>
            <label className="mb-2 block font-roboto text-[15px] font-semibold text-[#2C2C2C] lg:text-[16px]">
              Mobile No.
            </label>

            <div className="relative">
              <input
                type="text"
                placeholder="Mobile No."
                className="h-[52px] w-full rounded-[3px] border border-[#D8D8D8] px-4 pr-12 text-[14px] outline-none placeholder:text-[#B5B5B5] focus:border-[#9A843A] md:w-[270px]"
              />

              <Phone
                size={18}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#B5B5B5]"
              />
            </div>
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block font-roboto text-[15px] font-semibold text-[#2C2C2C] lg:text-[16px]">
            Email Address*
          </label>

          <div className="relative">
            <input
              type="email"
              placeholder="Enter Your Email Address"
              className="h-[52px] w-full rounded-[3px] border border-[#D8D8D8] px-4 pr-12 text-[14px] outline-none placeholder:text-[#B5B5B5] focus:border-[#9A843A] lg:w-[601px]"
            />

            <Mail
              size={18}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#B5B5B5]"
            />
          </div>
        </div>

        {/* Service */}
        <div>
          <label className="mb-2 block font-roboto text-[15px] font-semibold text-[#2C2C2C] lg:text-[16px]">
            Select Service You Looking For
          </label>

          <div className="relative">
            <select
              className="
                h-[52px]
                w-full
                appearance-none
                rounded-[3px]
                border
                border-[#D8D8D8]
                bg-white
                px-4
                text-[14px]
                text-[#777]
                outline-none
                focus:border-[#9A843A]
                lg:w-[601px]
              "
            >
              <option>Made to Measure</option>
              <option>Custom Suit</option>
              <option>Wedding Suit</option>
              <option>Alterations</option>
            </select>

            <ChevronDown
              size={18}
              className="absolute right-4 top-1/2 -translate-y-1/2"
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <textarea
            rows={5}
            placeholder="Message"
            className="w-full rounded-[3px] border border-[#D8D8D8] p-4 text-[14px] outline-none placeholder:text-[#B5B5B5] focus:border-[#9A843A] lg:w-[601px]"
          />
        </div>

        {/* Checkbox */}
        <label className="flex items-start gap-2 text-[13px] leading-6 text-[#7A7A7A]">
          <input type="checkbox" className="mt-1 shrink-0 accent-[#9A843A]" />

          <span>
            I agree to the{" "}
            <span className="text-[#9A843A]">Terms & Conditions</span> and{" "}
            <span className="text-[#9A843A]">Privacy Policy.</span>
          </span>
        </label>

        {/* Button */}
        <button
          className="
            h-[52px]
            w-full
            rounded-[3px]
            bg-[#9A843A]
            font-roboto
            text-[14px]
            font-semibold
            uppercase
            tracking-wide
            text-white
            transition
            hover:bg-[#8B7634]
            lg:w-[601px]
          "
        >
          Submit
        </button>
      </form>
    </div>
  );
}
