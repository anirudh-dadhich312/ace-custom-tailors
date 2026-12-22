import { Container } from "@/components/common";
import { RENTAL_PACKAGES } from "@/constants";
import { PackageCard } from "./PackageCard";
import { RentalDatePicker } from "./RentalDatePicker";

export function Rentals() {
  return (
    <section id="rentals" className="scroll-mt-24 bg-ink py-16 text-white lg:pb-24 lg:pt-[120px]">
      <Container>
        <div className="flex flex-col gap-12 xl:flex-row xl:items-center xl:gap-20">
          <div className="flex shrink-0 flex-col items-start gap-6">
            <p className="flex items-center gap-3 text-[11.5px] font-semibold uppercase leading-4 tracking-[0.2em] text-gold-300">
              <span aria-hidden className="h-px w-7 bg-gold-300" />
              Rentals
            </p>
            <h2 className="text-[56px] leading-[0.92] tracking-[-0.01em] sm:text-[80px] lg:text-[104px]">
              <span className="block font-display font-semibold">Rent a tux</span>
              <span className="block font-display font-medium italic text-gold-300">from $99</span>
            </h2>
            <p className="max-w-[430px] text-base leading-[26px] text-n-300">
              Tell us the date of your event. We hold the suit, fit it, and take it back afterwards. Free fitting on every package.
            </p>
            <RentalDatePicker />
          </div>

          <div className="grid w-full items-start gap-[18px] sm:grid-cols-3">
            {RENTAL_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.name} pkg={pkg} />
            ))}
          </div>
        </div>

        <p className="mt-7 flex items-center gap-2.5 pt-7 text-xs leading-[22px] text-n-400">
          <span className="rounded-[2px] bg-[#fdf3dd] px-[7px] py-0.5 text-[9.5px] font-medium uppercase leading-4 tracking-[0.16em] text-n-700">
            Sample
          </span>
          Prices above $99 and package contents are placeholders until confirmed.
        </p>
      </Container>
    </section>
  );
}
