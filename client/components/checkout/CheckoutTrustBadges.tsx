import { TrustBadge } from "@/app/checkout/type";
import { FiClock, FiCreditCard, FiRotateCcw, FiTruck } from "react-icons/fi";

const TRUST_BADGES: TrustBadge[] = [
  {
    id: "free-shipping",
    Icon: FiTruck,
    title: "Free Shipping",
    description: "Free shipping on all US order or order above $200.",
  },
  {
    id: "returns",
    Icon: FiRotateCcw,
    title: "30 Days Return",
    description: "Simply return it within 30 days for an exchange.",
  },
  {
    id: "secure-payment",
    Icon: FiCreditCard,
    title: "100% Payment Secure",
    description: "We ensure secure payment with PEV.",
  },
  {
    id: "support",
    Icon: FiClock,
    title: "24/7 Customer Support",
    description: "Always here to answer your questions.",
  },
];

export default function CheckoutTrustBadges() {
  return (
    <div className="w-full rounded-md border border-[#7D702B] bg-white">
      <div className="grid grid-cols-1 divide-dashed divide-y divide-[#7D702B] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {TRUST_BADGES.map((badge) => (
          <div
            key={badge.id}
            className="flex flex-col items-center gap-2 px-6 py-6 text-center"
          >
            <badge.Icon
              className="h-6 w-6 text-[#1A1A1A]"
              aria-hidden
            />
            <p className="text-sm font-bold tracking-wide text-[#1A1A1A]">
              {badge.title}
            </p>
            <p className="text-xs text-[#7A7568]">{badge.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
