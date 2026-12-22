import { Eyebrow } from "@/components/common";
import { BEST_SELLERS } from "@/constants";
import { ProductSlider } from "./ProductSlider";

export function BestSellers() {
  return (
    <section id="shop" className="scroll-mt-24 py-16 lg:pb-24 lg:pt-32">
      <ProductSlider
        products={BEST_SELLERS}
        heading={
          <>
            <Eyebrow>Best sellers</Eyebrow>
            <h2 className="mt-5 whitespace-nowrap text-[48px] leading-[0.95] tracking-[-0.01em] sm:text-[60px] lg:text-[72px]">
              <span className="block font-display font-semibold">Most loved</span>
              <span className="block font-display font-medium italic">this season</span>
            </h2>
          </>
        }
      />
    </section>
  );
}
