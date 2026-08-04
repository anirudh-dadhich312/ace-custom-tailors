"use client";

import { Suspense, useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";

// useSearchParams must be inside a Suspense boundary; this tiny reader isolates
// it so the rest of the form can render without bailing out of static gen.
function ServicePreselect({ onResolve }: { onResolve: (s: string) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const s = searchParams.get("service");
    if (s && SERVICES.includes(s)) onResolve(s);
  }, [searchParams, onResolve]);
  return null;
}

type FormValues = {
  fullName: string;
  suburb: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

// Full list of services offered on the site (UI labels). Each maps to a
// serviceType value the Strapi `appointment` schema accepts — the enum is
// [consultation, fitting, alteration, rental, measurement, wedding-consultation].
const SERVICES = [
  "Custom Tailoring",
  "Wedding Suits",
  "Rentals",
  "Alterations",
  "Consultations",
  "Women's Tailoring",
  "Custom Shirts",
  "Custom Shoes",
  "Made to Measure",
];

// Map the friendly UI label to a valid `serviceType` enum value.
const SERVICE_TYPE_MAP: Record<string, string> = {
  "Custom Tailoring": "consultation",
  "Wedding Suits": "wedding-consultation",
  Rentals: "rental",
  Alterations: "alteration",
  Consultations: "consultation",
  "Women's Tailoring": "consultation",
  "Custom Shirts": "measurement",
  "Custom Shoes": "measurement",
  "Made to Measure": "measurement",
};

export default function AppointmentForm() {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormValues>();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [feedback, setFeedback] = useState("");

  const onSubmit = async (data: FormValues) => {
    setStatus("submitting");
    setFeedback("");
    // Map the form fields to the /api/appointments contract.
    const [firstName, ...rest] = data.fullName.trim().split(" ");
    const lastName = rest.join(" ") || firstName;
    const payload = {
      firstName,
      lastName,
      email: data.email,
      phone: data.phone,
      // Backend enum-safe value; keep the friendly label in notes for the team.
      serviceType: SERVICE_TYPE_MAP[data.service] ?? "consultation",
      preferredDate: data.date,
      preferredTime: data.time,
      notes: [
        `Service requested: ${data.service}`,
        data.suburb ? `Suburb/Postcode: ${data.suburb}` : "",
        data.message,
      ]
        .filter(Boolean)
        .join("\n"),
    };
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Could not book appointment.");
      }
      setStatus("success");
      setFeedback(json.message || "Appointment booked! Check your email.");
      reset();
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <div className="w-full max-w-[500px] border border-[#D9D9D9] bg-white px-10 py-9 shadow-[0_8px_25px_rgba(0,0,0,0.12)]">
      <Suspense fallback={null}>
        <ServicePreselect onResolve={(s) => setValue("service", s)} />
      </Suspense>
      {/* Heading */}
      <h2 className="mb-9 text-center text-[52px] font-black uppercase leading-none tracking-[-1px]">
        GET YOUR{" "}
        <span className="text-[#FF705B]">QUOTE</span>
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
      >
        {/* Full Name */}
        <div>
          <label className="mb-2 block text-[15px] font-semibold text-[#2F2F2F]">
            Full Name*
          </label>

          <input
            {...register("fullName", {
              required: "Full name is required",
            })}
            placeholder="Your full name"
            className="appointment-input"
          />

          {errors.fullName && (
            <p className="mt-1 text-xs text-red-500">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Suburb */}
        <div>
          <label className="mb-2 block text-[15px] font-semibold text-[#2F2F2F]">
            Suburb / Postcode*
          </label>

          <input
            {...register("suburb", {
              required: "Suburb or postcode is required",
            })}
            placeholder="Enter your suburb or postcode"
            className="appointment-input"
          />
          {errors.suburb && (
            <p className="mt-1 text-xs text-red-500">{errors.suburb.message}</p>
          )}
        </div>

        {/* Phone + Email */}
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="mb-2 block text-[15px] font-semibold">
              Phone Number*
            </label>

            <input
              type="tel"
              inputMode="tel"
              maxLength={20}
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^\+?[0-9]{7,15}$/,
                  message: "Enter a valid phone number (digits only)",
                },
              })}
              placeholder="Your phone number"
              className="appointment-input"
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-600">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-[15px] font-semibold">
              Email Address*
            </label>

            <input
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
              placeholder="Your Email Address"
              className="appointment-input"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        {/* Services */}
        <div>
          <label className="mb-2 block text-[15px] font-semibold">
            Services Type*
          </label>

          <div className="relative">
            <select
              {...register("service", { required: "Please select a service" })}
              defaultValue=""
              className="appointment-input appearance-none pr-12 text-[#8D8D8D]"
            >
              <option value="" disabled>
                Select a service
              </option>

              {SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <ChevronDown
              size={22}
              strokeWidth={3}
              className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[#222]"
            />
          </div>
          {errors.service && (
            <p className="mt-1 text-sm text-red-600">
              {errors.service.message}
            </p>
          )}
        </div>

        {/* Date */}
        <div>
          <label className="mb-2 block text-[15px] font-semibold">
            Preferred Date*
          </label>

          <input
            type="date"
            {...register("date", { required: "Preferred date is required" })}
            className="appointment-input"
          />
          {errors.date && (
            <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>
          )}
        </div>

        {/* Time */}
        <div>
          <label className="mb-2 block text-[15px] font-semibold">
            Preferred Time*
          </label>

          <input
            type="time"
            {...register("time", { required: "Preferred time is required" })}
            className="appointment-input"
          />
          {errors.time && (
            <p className="mt-1 text-sm text-red-600">{errors.time.message}</p>
          )}
        </div>

        {/* Additional Information */}
        <div>
          <label className="mb-2 block text-[15px] font-semibold">
            Additional Information
          </label>

          <textarea
            rows={5}
            {...register("message")}
            placeholder="Tell us about your preferences, event date, fabric choices or any special requests"
            className="appointment-textarea"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={status === "submitting"}
          className="mt-2 h-[54px] w-full rounded bg-[#8A7A2A] text-[15px] font-semibold text-white transition-all duration-300 hover:bg-[#76671F] disabled:opacity-60"
        >
          {status === "submitting" ? "Booking…" : "Book Appointment"}
        </button>

        {status === "success" && (
          <p className="rounded bg-green-50 px-4 py-3 text-center text-[13px] text-green-700">
            {feedback}
          </p>
        )}
        {status === "error" && (
          <p className="rounded bg-red-50 px-4 py-3 text-center text-[13px] text-red-600">
            {feedback}
          </p>
        )}

        {/* Footer */}
        <p className="text-center text-[11px] text-[#6F6F6F]">
          Your information is secure and will not be shared.
        </p>
      </form>
    </div>
  );
}