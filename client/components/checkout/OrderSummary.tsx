import { FiCreditCard, FiHeadphones, FiRefreshCw } from "react-icons/fi";
import { OrderItem as OrderItemType, OrderTotals } from "@/app/checkout/type";
import { formatCurrency } from "@/utils/utils";
import OrderItem from "./OrderItem";
import CouponBox from "./CouponBox";
// import CouponBox from "./CouponBox";

interface OrderSummaryProps {
  items: OrderItemType[];
  totals: OrderTotals;
  couponCode: string;
  onCouponChange: (value: string) => void;
  onApplyCoupon: () => void;
  couponStatus: "idle" | "applied" | "invalid";
  // Line editing (quantity / remove) — only wired for a real cart.
  editable?: boolean;
  onSetQuantity?: (index: number, quantity: number) => void;
  onRemove?: (index: number) => void;
}

const PERKS = [
  {
    id: "secure-payment",
    Icon: FiCreditCard,
    title: "Secure Payment",
    description: "Your payment information is safe with us.",
  },
  {
    id: "easy-returns",
    Icon: FiRefreshCw,
    title: "Easy Returns",
    description: "30-days hassle free return policy.",
  },
  {
    id: "premium-support",
    Icon: FiHeadphones,
    title: "Premium Support",
    description: "We're here to help you anytime.",
  },
];

export default function OrderSummary({
  items,
  totals,
  couponCode,
  onCouponChange,
  onApplyCoupon,
  couponStatus,
  editable = false,
  onSetQuantity,
  onRemove,
}: OrderSummaryProps) {
  return (
    <aside className="w-full rounded-md bg-[#7D702B1F] p-6 min-h-full">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold tracking-wide text-[#1A1A1A]">
          ORDERS SUMMARY
        </h2>
        <span className="text-sm text-[#7A7568]">{items.length} Items</span>
      </div>

      <div className="flex flex-col gap-5">
        {items.map((item, i) => (
          <OrderItem
            key={`${item.id}-${item.size}-${item.fabric}-${item.fit ?? ""}-${i}`}
            item={item}
            editable={editable}
            onIncrease={() => onSetQuantity?.(i, item.qty + 1)}
            onDecrease={() => onSetQuantity?.(i, item.qty - 1)}
            onRemove={() => onRemove?.(i)}
          />
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-2.5 border-t border-[#6B6B6B] pt-5 text-sm">
        <div className="flex items-center justify-between text-[#1A1A1A]">
          <span>Subtotal</span>
          <span className="font-medium">
            {formatCurrency(totals.subtotal)}
          </span>
        </div>
        {totals.discount > 0 && (
          <div className="flex items-center justify-between text-[#1A1A1A]">
            <span>Discount</span>
            <span className="font-medium text-green-700">
              -{formatCurrency(totals.discount)}
            </span>
          </div>
        )}
        <div className="flex items-center justify-between text-[#1A1A1A]">
          <span>Shipping</span>
          <span className="font-medium text-green-700">
            {totals.shipping === 0 ? "FREE" : formatCurrency(totals.shipping)}
          </span>
        </div>
        <div className="flex items-center justify-between text-[#1A1A1A]">
          <span>Tax ({Math.round(totals.taxRate * 100)}%)</span>
          <span className="font-medium">{formatCurrency(totals.tax)}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#6B6B6B] pt-4">
        <span className="text-base font-bold text-[#1A1A1A]">Total</span>
        <span className="text-base font-bold text-[#1A1A1A]">
          {formatCurrency(totals.total)}
        </span>
      </div>

      <div className="mt-6">
        <CouponBox
          value={couponCode}
          onChange={onCouponChange}
          onApply={onApplyCoupon}
          status={couponStatus}
        />
      </div>

      <div className="mt-6 flex flex-col gap-8 border-t border-[#6B6B6B] pt-5">
        {PERKS.map((perk) => (
          <div key={perk.id} className="flex items-start gap-3">
            <perk.Icon
              className="mt-0.5 h-5 w-5 shrink-0 text-[#1A1A1A]"
              aria-hidden
            />
            <div>
              <p className="text-sm font-semibold text-[#1A1A1A]">
                {perk.title}
              </p>
              <p className="text-xs text-[#7A7568]">{perk.description}</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
