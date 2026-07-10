"use client";

import { FiShield } from "react-icons/fi";
import { formatCurrency } from "@/utils/utils";

interface SecurePaymentCardProps {
  total: number;
  isSubmitting?: boolean;
  onPay?: () => void;
}

export default function SecurePaymentCard({
  total,
  isSubmitting = false,
  onPay,
}: SecurePaymentCardProps) {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex items-start gap-3 rounded-md border border-gold bg-[#EFEEE6] px-5 py-4">
        <FiShield
          className="mt-0.5 h-5 w-5 shrink-0 text-[#1A1A1A]"
          aria-hidden
        />
        <div>
          <p className="text-sm font-semibold text-[#1A1A1A]">
            Your Payment is 100% Secure
          </p>
          <p className="mt-0.5 text-xs text-[#7A7568]">
            We use industry-standard encryption to protect your payment
            information.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onPay}
        disabled={isSubmitting}
        className="flex w-full items-center justify-center rounded-md bg-[#1A1A1A] px-6 py-4 text-sm font-bold tracking-wide text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span>{isSubmitting ? "PROCESSING…" : "PAY SECURELY"}</span>
        {/* <span>{formatCurrency(total)}</span> */}
      </button>

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#7A7568]">
        <FiShield className="h-3.5 w-3.5 shrink-0" aria-hidden />
        You will not be charged until you review your order on the next
        step.
      </p>
    </div>
  );
}
