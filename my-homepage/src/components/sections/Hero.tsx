import Image from "next/image";
import { Container } from "@/components/common";
import { ButtonLink } from "@/components/ui";

export function Hero() {
  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-ink text-white sm:min-h-[640px] lg:h-[740px]">
      <Image
        src="/images/hero/hero-banner.jpg"
        alt="Man in a tailored black blazer and turtleneck leaning against a wooden fence"
        fill
        preload
        sizes="100vw"
        quality={80}
        className="object-cover object-[70%_30%]"
      />
      {/* Darkens the left side so the headline stays legible on any screen size */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />

      <Container className="relative py-16">
        <p className="font-roboto text-sm font-semibold uppercase tracking-wide sm:text-base">Louisville, Kentucky</p>
        <h1 className="mt-10 font-display text-[64px] font-semibold leading-[0.88] tracking-[-0.02em] sm:text-[96px] lg:mt-12 lg:text-[132px]">
          Dressed
          <br />
          for the Day
        </h1>
        <p className="mt-8 font-roboto text-base font-semibold lg:mt-12">Every suit is fitted by our Louisville tailors.</p>
        <div className="mt-8 flex flex-wrap gap-5">
          <ButtonLink href="/#shop" variant="gold" size="hero">
            Shop Now
          </ButtonLink>
          <ButtonLink href="/#fitting" variant="whiteOutline" size="hero">
            Book a Fitting
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
