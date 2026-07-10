"use client";

import { PAYMENT_METHODS } from "@/app/checkout/data/data";
import { PaymentMethodId } from "@/app/checkout/type";
import { useState } from "react";

interface PaymentMethodListProps {
  /** Controlled selection. If omitted, the component manages its own state. */
  selected?: PaymentMethodId;
  onChange?: (id: PaymentMethodId) => void;
}

export default function PaymentMethodList({
  selected,
  onChange,
}: PaymentMethodListProps) {
  const [internalSelected, setInternalSelected] =
    useState<PaymentMethodId>("card");

  const activeId = selected ?? internalSelected;

  const handleSelect = (id: PaymentMethodId) => {
    setInternalSelected(id);
    onChange?.(id);
  };

  return (
    <fieldset className="w-full">
    
      <div className="flex flex-col gap-3">
        {PAYMENT_METHODS.map((method) => {
          const isActive = method.id === activeId;
          const { Icon } = method;

          return (
            <label
              key={method.id}
              className={[
                "flex cursor-pointer items-center justify-between gap-4 rounded-md border bg-white px-5 py-4 transition-colors",
                isActive
                  ? "border-[#B79A5D] ring-1 ring-[#B79A5D]"
                  : "border-[#E7E2D5] hover:border-[#C9C2AE]",
              ].join(" ")}
            >
              <input
                type="radio"
                name="payment-method"
                value={method.id}
                checked={isActive}
                onChange={() => handleSelect(method.id)}
                className="sr-only"
              />

              <span className="flex items-center gap-4">
                <Icon className="h-5 w-5 shrink-0 text-[#1A1A1A]" aria-hidden />
                <span className="flex flex-col">
                  <span className="text-sm font-semibold text-[#1A1A1A]">
                    {method.title}
                  </span>
                  <span className="text-xs text-[#7A7568]">
                    {method.description}
                  </span>
                </span>
              </span>

              {method.brands.length > 0 && (
                <span className="flex shrink-0 items-center gap-3">
                  {method.brands.map((brand) =>
                    brand.Icon ? (
                      <brand.Icon
                        key={brand.label}
                        aria-label={brand.label}
                        className="h-6 w-auto"
                        style={brand.color ? { color: brand.color } : undefined}
                      />
                    ) : (
                      <span
                        key={brand.label}
                        className="rounded-sm bg-[#F2EEE2] px-2 py-1 text-[11px] font-bold italic tracking-wide text-[#1A1A1A]"
                      >
                        {brand.label}
                      </span>
                    ),
                  )}
                </span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
