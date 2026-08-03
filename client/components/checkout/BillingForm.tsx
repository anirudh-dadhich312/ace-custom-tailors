"use client";

import { useFormContext } from "react-hook-form";

// Billing (and optional shipping) details collected BEFORE the payment step.
// Uses the shared react-hook-form context from the checkout page. Fields are
// required + validated; the "Continue to Payment" gate on the page checks these
// before revealing the payment section.
export default function BillingForm() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const sameAsBilling = watch("shipToSame");

  const input =
    "h-11 w-full rounded-md border border-neutral-300 px-3 text-sm outline-none focus:border-[#9A843A]";
  const err = "mt-1 text-xs text-red-600";

  return (
    <section className="rounded-md border border-neutral-200 p-5">
      <h2 className="text-lg font-bold tracking-wide text-[#1A1A1A]">
        BILLING DETAILS
      </h2>
      <p className="mt-1 text-sm text-[#7A7568]">
        We&rsquo;ll use these details for your order and invoice.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium">Full Name*</label>
          <input
            {...register("billingName", { required: "Full name is required" })}
            className={input}
            placeholder="Full name"
          />
          {errors.billingName && (
            <p className={err}>{String(errors.billingName.message)}</p>
          )}
        </div>
        <div>
          <label className="text-sm font-medium">Email*</label>
          <input
            type="email"
            {...register("billingEmail", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email",
              },
            })}
            className={input}
            placeholder="you@example.com"
          />
          {errors.billingEmail && (
            <p className={err}>{String(errors.billingEmail.message)}</p>
          )}
        </div>
        <div>
          <label className="text-sm font-medium">Phone*</label>
          <input
            type="tel"
            inputMode="tel"
            maxLength={20}
            {...register("billingPhone", {
              required: "Phone is required",
              pattern: {
                value: /^\+?[0-9]{7,15}$/,
                message: "Enter a valid phone number (digits only)",
              },
            })}
            className={input}
            placeholder="Phone number"
          />
          {errors.billingPhone && (
            <p className={err}>{String(errors.billingPhone.message)}</p>
          )}
        </div>
        <div>
          <label className="text-sm font-medium">Country*</label>
          <input
            {...register("billingCountry", { required: "Country is required" })}
            className={input}
            placeholder="Country"
            defaultValue="United States"
          />
          {errors.billingCountry && (
            <p className={err}>{String(errors.billingCountry.message)}</p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-medium">Address Line 1*</label>
          <input
            {...register("billingAddress1", {
              required: "Address is required",
            })}
            className={input}
            placeholder="Street address"
          />
          {errors.billingAddress1 && (
            <p className={err}>{String(errors.billingAddress1.message)}</p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-medium">Address Line 2</label>
          <input
            {...register("billingAddress2")}
            className={input}
            placeholder="Apartment, suite, etc. (optional)"
          />
        </div>
        <div>
          <label className="text-sm font-medium">City*</label>
          <input
            {...register("billingCity", { required: "City is required" })}
            className={input}
            placeholder="City"
          />
          {errors.billingCity && (
            <p className={err}>{String(errors.billingCity.message)}</p>
          )}
        </div>
        <div>
          <label className="text-sm font-medium">State*</label>
          <input
            {...register("billingState", { required: "State is required" })}
            className={input}
            placeholder="State"
          />
          {errors.billingState && (
            <p className={err}>{String(errors.billingState.message)}</p>
          )}
        </div>
        <div>
          <label className="text-sm font-medium">Postal Code*</label>
          <input
            {...register("billingPostal", {
              required: "Postal code is required",
            })}
            className={input}
            placeholder="Postal code"
          />
          {errors.billingPostal && (
            <p className={err}>{String(errors.billingPostal.message)}</p>
          )}
        </div>
      </div>

      {/* Shipping toggle */}
      <label className="mt-5 flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          defaultChecked
          {...register("shipToSame")}
          className="accent-[#9A843A]"
          onChange={(e) => setValue("shipToSame", e.target.checked)}
        />
        Ship to the same address
      </label>

      {sameAsBilling === false && (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="text-sm font-medium">Shipping Address*</label>
            <input
              {...register("shippingAddress1", {
                required: "Shipping address is required",
              })}
              className={input}
              placeholder="Street address"
            />
            {errors.shippingAddress1 && (
              <p className={err}>{String(errors.shippingAddress1.message)}</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium">City*</label>
            <input
              {...register("shippingCity", { required: "City is required" })}
              className={input}
              placeholder="City"
            />
            {errors.shippingCity && (
              <p className={err}>{String(errors.shippingCity.message)}</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium">Postal Code*</label>
            <input
              {...register("shippingPostal", {
                required: "Postal code is required",
              })}
              className={input}
              placeholder="Postal code"
            />
            {errors.shippingPostal && (
              <p className={err}>{String(errors.shippingPostal.message)}</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
