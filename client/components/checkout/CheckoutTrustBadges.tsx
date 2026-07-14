import { TrustBadge } from "@/app/checkout/type";
import Image from "next/image";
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

// const TRUST_BADGES = [
//   {
//     title: "FREE SHIPPING",
//     body: "Free shipping on all US order or order above $200.",
//     icon: "/images/custom-made/icons/Shopicon.svg",
//   },
//   {
//     title: "30 DAYS RETURN",
//     body: "Simply return it within 30 days for an exchange.",
//     icon: "/images/custom-made/icons/Group 1590.svg",
//   },
//   {
//     title: "100% PAYMENT SECURE",
//     body: "We ensure secure payment with PEV",
//     icon: "/images/custom-made/icons/Group 1596.svg",
//   },
//   {
//     title: "24/7 CUSTOMER SUPPORT",
//     body: "Always here to answer your questions.",
//     icon: "/images/custom-made/icons/Group.svg",
//   },
// ] as const;

export default function CheckoutTrustBadges() {
  return (
    <div className="w-full rounded-md border border-[#7D702B]">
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
         {/* {TRUST_BADGES.map((badge, index) => (
                  <div
                    key={badge.title}
                    className={`relative flex flex-col items-center px-6 text-center lg:px-10 ${
                      index !== TRUST_BADGES.length - 1
                        ? "lg:after:absolute lg:after:right-0 lg:after:top-1/2 lg:after:h-[110px] lg:after:-translate-y-1/2 lg:after:border-r lg:after:border-dashed lg:after:border-[#B6A772]"
                        : ""
                    }`}
                  >
                    <Image
                      src={badge.icon}
                      alt={badge.title}
                      width={42}
                      height={42}
                      className="mb-5 h-[42px] w-[42px] text-[#141414]"
                    />

                    <h3 className="font-roboto text-[16px] font-semibold uppercase leading-none text-[#1A1A1A]">
                      {badge.title}
                    </h3>

                    <p className="mt-3 max-w-[180px] font-roboto text-[14px] leading-[22px] text-[#7A7568]">
                      {badge.body}
                    </p>
                  </div>
                ))} */}
      </div>
    </div>
  );
}
