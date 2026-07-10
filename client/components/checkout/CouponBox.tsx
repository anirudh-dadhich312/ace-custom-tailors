"use client";

interface CouponBoxProps {
  value: string | any;
  onChange: (value: string) => void;
  onApply: () => void;
  status: "idle" | "applied" | "invalid";
}

export default function CouponBox({
  value,
  onChange,
  onApply,
  status,
}: CouponBoxProps) {
  return (
    <div className="w-full">
      <label
        htmlFor="couponCode"
        className="mb-2 block text-sm font-medium text-[#1A1A1A]"
      >
        Have a coupon code?
      </label>
      <div className="flex gap-2">
        <input
          id="couponCode"
          placeholder="Enter coupon code"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onApply()}
          className="w-full rounded-md border border-[#555353] bg-transparent px-4 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#B3AD9C] focus:border-[#B79A5D] focus:outline-none focus:ring-1 focus:ring-[#B79A5D]"
        />
        <button
          type="button"
          onClick={onApply}
          className="shrink-0 rounded-md bg-[#B79A5D] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Apply
        </button>
      </div>

      {status === "applied" && (
        <p className="mt-1.5 text-xs font-medium text-green-700">
          Coupon applied successfully.
        </p>
      )}
      {status === "invalid" && (
        <p className="mt-1.5 text-xs font-medium text-red-600">
          That coupon code isn&apos;t valid.
        </p>
      )}
    </div>
  );
}
