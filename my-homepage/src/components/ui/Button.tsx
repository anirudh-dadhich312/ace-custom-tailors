import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/utils";

type Variant = "ink" | "inkOutline" | "gold" | "whiteOutline";
type Size = "sm" | "lg" | "hero";

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: Variant;
  size?: Size;
}

const base = "inline-flex items-center justify-center whitespace-nowrap transition-colors";

const sizes: Record<Size, string> = {
  // Compact pill used in the header
  sm: "h-[42px] rounded-full border px-[22px] text-[11.5px] font-semibold uppercase leading-4 tracking-[0.1em]",
  // Full-size pill used on pricing cards
  lg: "h-[54px] rounded-full border px-[34px] text-[12.5px] font-semibold uppercase leading-4 tracking-[0.1em]",
  // Rectangular call-to-action used in the hero
  hero: "min-w-[139px] rounded-[5px] border p-2.5 font-roboto text-base font-bold leading-none",
};

const variants: Record<Variant, string> = {
  ink: "border-ink bg-ink text-white hover:bg-gold-700 hover:border-gold-700",
  inkOutline: "border-ink text-ink hover:bg-ink hover:text-white",
  gold: "border-gold-500 bg-gold-500 text-white hover:bg-gold-600 hover:border-gold-600",
  whiteOutline: "border-white text-white hover:bg-white hover:text-ink",
};

export function ButtonLink({ variant = "ink", size = "sm", className, ...props }: ButtonLinkProps) {
  return <Link className={cn(base, sizes[size], variants[variant], className)} {...props} />;
}
