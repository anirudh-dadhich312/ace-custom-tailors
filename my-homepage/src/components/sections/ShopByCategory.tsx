import { Container, Eyebrow } from "@/components/common";
import { CATEGORIES } from "@/constants";
import { CategoryShowcase } from "./CategoryShowcase";

export function ShopByCategory() {
  return (
    <section id="suits" className="scroll-mt-24 bg-ink py-16 text-white lg:pb-[77px] lg:pt-[52px]">
      <Container>
        <Eyebrow>Shop by category</Eyebrow>
        <h2 className="mt-5 max-w-[505px] font-display text-[34px] font-semibold leading-[1.3] tracking-[-0.01em] sm:text-[44px] lg:leading-[68px]">
          Explore Our Collection, Tailored to Every Occasion
        </h2>
        <div className="mt-4">
          <CategoryShowcase categories={CATEGORIES} />
        </div>
      </Container>
    </section>
  );
}
