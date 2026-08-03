"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Mail, ChevronDown, Phone } from "lucide-react";

type ContactFormData = {
  fullName: string;
  zipCode: string;
  giftCode: string;
  mobile: string;
  email: string;
  service: string;
  message: string;
  agree: boolean;
};

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();

  const [status, setStatus] = useState<Status>("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const onSubmit = async (data: ContactFormData) => {
    setStatus("submitting");
    setStatusMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.fullName,
          email: data.email,
          phone: data.mobile,
          serviceInterest: data.service,
          message: [
            data.message,
            data.zipCode ? `ZIP: ${data.zipCode}` : "",
            data.giftCode ? `Gift Code: ${data.giftCode}` : "",
          ]
            .filter(Boolean)
            .join("\n"),
          source: "contact-page",
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Could not send your message.");
      }
      setStatus("success");
      setStatusMsg(
        result.message || "Message sent! We'll get back to you within 24 hours.",
      );
      reset();
    } catch (err) {
      setStatus("error");
      setStatusMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <div className="relative w-full max-w-[601px]">
      {/* Divider */}
      <div className="absolute -left-10 top-0 hidden h-full border-l border-[#CFC7B5] lg:block">
        <span className="absolute -left-[5px] top-0 h-[8px] w-[8px] rotate-45 bg-[#9A843A]" />
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        {/* Row 1 */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-[61px] md:gap-y-6">
          <div>
            <label className="mb-2 block font-roboto text-[15px] font-semibold text-[#2C2C2C] lg:text-[16px]">
              Full Name*
            </label>

            <input
              {...register("fullName", {
                required: "Full Name is required",
              })}
              placeholder="Enter Your First Name"
              className="h-[52px] w-full rounded-[3px] border border-[#D8D8D8] px-4 text-[14px] outline-none placeholder:text-[#B5B5B5] focus:border-[#9A843A] md:w-[270px]"
            />

            {errors.fullName && (
              <p className="mt-1 text-sm text-red-500">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block font-roboto text-[15px] font-semibold text-[#2C2C2C] lg:text-[16px]">
              ZIP Code
            </label>

            <input
              {...register("zipCode")}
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
              {...register("giftCode", {
                required: "Gift Code is required",
              })}
              placeholder="Enter Gift Code"
              className="h-[52px] w-full rounded-[3px] border border-[#D8D8D8] px-4 text-[14px] outline-none placeholder:text-[#B5B5B5] focus:border-[#9A843A] md:w-[270px]"
            />

            {errors.giftCode && (
              <p className="mt-1 text-sm text-red-500">
                {errors.giftCode.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block font-roboto text-[15px] font-semibold text-[#2C2C2C] lg:text-[16px]">
              Mobile No.
            </label>

            <div className="relative">
              <input
                type="tel"
                inputMode="tel"
                maxLength={20}
                {...register("mobile", {
                  required: "Mobile Number is required",
                  pattern: {
                    value: /^\+?[0-9]{7,15}$/,
                    message: "Enter a valid phone number (digits only)",
                  },
                })}
                placeholder="Mobile No."
                className="h-[52px] w-full rounded-[3px] border border-[#D8D8D8] px-4 pr-12 text-[14px] outline-none placeholder:text-[#B5B5B5] focus:border-[#9A843A] md:w-[270px]"
              />

              <Phone
                size={18}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#B5B5B5]"
              />
            </div>

            {errors.mobile && (
              <p className="mt-1 text-sm text-red-500">
                {errors.mobile.message}
              </p>
            )}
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
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value:
                    /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Enter a valid email",
                },
              })}
              placeholder="Enter Your Email Address"
              className="h-[52px] w-full rounded-[3px] border border-[#D8D8D8] px-4 pr-12 text-[14px] outline-none placeholder:text-[#B5B5B5] focus:border-[#9A843A] lg:w-[601px]"
            />

            <Mail
              size={18}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#B5B5B5]"
            />
          </div>

          {errors.email && (
            <p className="mt-1 text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Service */}
        <div>
          <label className="mb-2 block font-roboto text-[15px] font-semibold text-[#2C2C2C] lg:text-[16px]">
            Select Service You Looking For
          </label>

          <div className="relative">
            <select
              {...register("service")}
              className="h-[52px] w-full appearance-none rounded-[3px] border border-[#D8D8D8] bg-white px-4 text-[14px] text-[#777] outline-none focus:border-[#9A843A] lg:w-[601px]"
            >
              <option value="">Select Service</option>
              <option value="Made to Measure">Made to Measure</option>
              <option value="Custom Suit">Custom Suit</option>
              <option value="Wedding Suit">Wedding Suit</option>
              <option value="Alterations">Alterations</option>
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
            {...register("message")}
            placeholder="Message"
            className="w-full rounded-[3px] border border-[#D8D8D8] p-4 text-[14px] outline-none placeholder:text-[#B5B5B5] focus:border-[#9A843A] lg:w-[601px]"
          />
        </div>

        {/* Checkbox */}
        <label className="flex items-start gap-2 text-[13px] leading-6 text-[#7A7A7A]">
          <input
            type="checkbox"
            {...register("agree", {
              required: "Please accept Terms & Conditions",
            })}
            className="mt-1 shrink-0 accent-[#9A843A]"
          />

          <span>
            I agree to the{" "}
            <span className="text-[#9A843A]">
              Terms & Conditions
            </span>{" "}
            and{" "}
            <span className="text-[#9A843A]">
              Privacy Policy
            </span>
            .
          </span>
        </label>

        {errors.agree && (
          <p className="text-sm text-red-500">
            {errors.agree.message}
          </p>
        )}

        {/* Status message */}
        {status === "success" && (
          <p className="rounded-[3px] bg-green-50 px-4 py-3 text-sm text-green-700 lg:w-[601px]">
            {statusMsg}
          </p>
        )}
        {status === "error" && (
          <p className="rounded-[3px] bg-red-50 px-4 py-3 text-sm text-red-600 lg:w-[601px]">
            {statusMsg}
          </p>
        )}

        {/* Button */}
        <button
          type="submit"
          disabled={status === "submitting"}
          className="h-[52px] w-full rounded-[3px] bg-[#9A843A] font-roboto text-[14px] font-semibold uppercase tracking-wide text-white transition hover:bg-[#8B7634] disabled:opacity-60 lg:w-[601px]"
        >
          {status === "submitting" ? "Sending…" : "Submit"}
        </button>
      </form>
    </div>
  );
}