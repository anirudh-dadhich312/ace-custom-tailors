import { ButtonLink } from "@/components/ui";
import type { RentalPackage } from "@/types";
import { cn } from "@/utils";

interface PackageCardProps {
  pkg: RentalPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const { name, tagline, price, features, featured } = pkg;

  return (
    <article
      className={cn(
        "flex w-full flex-col items-start gap-1.5 rounded-md border px-[26px] pb-7 pt-[34px]",
        featured ? "border-white bg-white text-ink" : "border-white/15 bg-white/5 text-white",
      )}
    >
      <h3 className={cn("font-display text-[42px] font-medium italic leading-[42px]", featured ? "text-gold-600" : "text-gold-300")}>
        {name}
      </h3>
      <p className={cn("text-[11px] font-medium uppercase leading-4 tracking-[0.16em]", featured ? "text-ink/70" : "text-white/70")}>
        {tagline}
      </p>
      <p className="flex items-end gap-1.5 whitespace-nowrap">
        <span className="font-display text-[64px] font-semibold leading-[72px]">${price}</span>
        <span className={cn("text-sm leading-[22px]", featured ? "text-ink/65" : "text-white/65")}>per event</span>
      </p>
      <ul className="mb-1.5 flex w-full flex-col gap-3 text-sm leading-[22px]">
        {features.map((feature) => (
          <li key={feature} className="flex gap-2">
            <span aria-hidden>✓</span>
            {feature}
          </li>
        ))}
      </ul>
      <ButtonLink href="/#fitting" size="lg" variant={featured ? "ink" : "whiteOutline"} className="w-full">
        Choose {name} →
      </ButtonLink>
    </article>
  );
}
