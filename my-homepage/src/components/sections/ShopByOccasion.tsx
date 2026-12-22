import { Container, Eyebrow } from "@/components/common";
import { OCCASIONS } from "@/constants";
import { OccasionCard } from "./OccasionCard";

export function ShopByOccasion() {
  return (
    <section id="occasions" className="scroll-mt-24 py-16 lg:py-20">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Eyebrow>Shop by occasion</Eyebrow>
            <h2 className="mt-5 text-[48px] leading-[0.95] tracking-[-0.01em] text-ink sm:text-[60px] lg:text-[72px]">
              <span className="block font-display font-semibold">Where are</span>
              <span className="block font-display font-medium italic">you going?</span>
            </h2>
          </div>
          <p className="max-w-[380px] text-base leading-[26px] text-n-600 lg:mt-6">
            Four moments, four wardrobes. Start with the event and we will show you the suit.
          </p>
        </div>

        <div className="mt-12 grid gap-[26px] sm:grid-cols-2 lg:mt-[68px] xl:grid-cols-4">
          {OCCASIONS.map((occasion) => (
            <OccasionCard key={occasion.title} occasion={occasion} />
          ))}
        </div>
      </Container>
    </section>
  );
}
