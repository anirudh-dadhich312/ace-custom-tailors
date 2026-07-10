"use client";

import { CHECKOUT_STEPS } from "@/app/checkout/data/data";
import { CheckoutStepId, StepStatus } from "@/app/checkout/type";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiCheck } from "react-icons/fi";

interface CheckoutStepperProps {
  /** Optional override — if omitted, the active step is derived from the URL pathname. */
  currentStep?: CheckoutStepId;
}

function getStepStatus(
  stepIndex: number,
  currentIndex: number
): StepStatus {
  if (stepIndex < currentIndex) return "completed";
  if (stepIndex === currentIndex) return "active";
  return "upcoming";
}

export default function CheckoutStepper({ currentStep }: CheckoutStepperProps) {
  const pathname = usePathname();

  const activeIndex = currentStep
    ? CHECKOUT_STEPS.findIndex((step) => step.id === currentStep)
    : CHECKOUT_STEPS.findIndex((step) => pathname?.includes(step.id));

  const currentIndex = activeIndex === -1 ? 0 : activeIndex;

  return (
    <header className="w-full border-b border-[#E3DDCC] bg-[#EEE9DC]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B79A5D] font-serif text-sm text-[#8C7439]"
          >
            A
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-[13px] font-semibold tracking-wide text-[#1A1A1A]">
              Ace Custom Tailors
            </span>
          </span>
        </Link>

        {/* Steps */}
        <nav aria-label="Checkout progress">
          <ol className="flex items-center gap-6 sm:gap-10">
            {CHECKOUT_STEPS.map((step, index) => {
              const status = getStepStatus(index, currentIndex);
              const isActive = status === "active";
              const isCompleted = status === "completed";

              return (
                <li key={step.id} className="relative pb-3">
                  <Link
                    href={step.href}
                    aria-current={isActive ? "step" : undefined}
                    className={[
                      "flex items-center gap-1.5 text-sm font-medium tracking-wide transition-colors",
                      isActive
                        ? "text-[#8C7439]"
                        : isCompleted
                        ? "text-[#1A1A1A] hover:text-[#8C7439]"
                        : "text-[#8A8578] hover:text-[#1A1A1A]",
                    ].join(" ")}
                  >
                    {isCompleted && (
                      <FiCheck
                        className="h-3.5 w-3.5 text-[#8C7439]"
                        aria-hidden
                      />
                    )}
                    {step.label}
                  </Link>

                  {isActive && (
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#8C7439]"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Spacer to balance logo width on wide screens */}
        <div className="hidden w-9 sm:block" aria-hidden />
      </div>
    </header>
  );
}
