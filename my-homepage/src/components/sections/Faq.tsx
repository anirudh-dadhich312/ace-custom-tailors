import { Container, Eyebrow } from "@/components/common";
import { ButtonLink } from "@/components/ui";
import { FAQS } from "@/constants";
import { FaqAccordion } from "./FaqAccordion";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-16 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-24">
        <div className="flex flex-col items-start gap-5">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="text-[48px] leading-[0.95] tracking-[-0.01em] sm:text-[60px] lg:text-[72px]">
            <span className="block font-display font-semibold">Good</span>
            <span className="block font-display font-medium italic text-gold-600">to know</span>
          </h2>
          <p className="max-w-[330px] text-base leading-[26px] text-n-600">
            Cannot find your answer? Call the store and we will help.
          </p>
          <ButtonLink href="/#contact" variant="inkOutline" size="lg">
            Contact us
          </ButtonLink>
        </div>

        <FaqAccordion items={FAQS} />
      </Container>
    </section>
  );
}
