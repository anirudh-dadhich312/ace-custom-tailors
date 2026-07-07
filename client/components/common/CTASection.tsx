import React from "react";
import { Container, Section } from "../layout/page";

const CTASection = () => {
  return (
    <Section className="bg-white py-12 md:py-16 lg:py-24">
      <Container>
        <div className="mx-auto flex flex-col rounded-[2px] bg-[#1C1811] px-6 py-8 lg:flex-row lg:items-center lg:px-16 lg:py-10">
          {/* Left Content */}
          <div className="flex w-full flex-col items-center justify-center text-center lg:w-1/2">
            <p className="font-roboto text-base font-medium uppercase text-gold sm:text-lg lg:text-[20px]">
              Custom Made Suits
            </p>

            <h2 className="mt-2 font-bebas text-[34px] font-normal uppercase leading-none text-white sm:text-[42px] lg:text-[50px] lg:leading-[55px]">
              Crafted The Right Way
            </h2>

            <div className="mt-5 flex w-full max-w-[260px] items-center justify-center gap-3 sm:gap-5">
              <span className="h-px flex-1 bg-gold" />

              <span className="whitespace-nowrap font-roboto text-base font-medium uppercase text-gold sm:text-lg lg:text-[20px]">
                Since 1989
              </span>

              <span className="h-px flex-1 bg-gold" />
            </div>
          </div>

          {/* Divider */}
          <div className="relative mx-auto my-8 h-px w-32 bg-gold lg:my-0 lg:h-[215px] lg:w-px">
            <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold lg:h-4 lg:w-4" />
          </div>

          {/* Right Content */}
          <div className="w-full space-y-6 text-center lg:w-1/2 lg:pl-16 lg:text-left">
            <p className="font-roboto text-sm leading-6 text-white/90 lg:text-[14px] lg:leading-[20px]">
              Drape the most luxurious fabric around your shoulders and
              experience the distinction of a tailor made suit. At Ace Custom
              Tailors, every garment is a reflection of your unique physique and
              daily requirements. Whether you need a commanding Black Event
              Suit, a professional Navy Business Suit, or a versatile Grey
              Essential, our pieces are meticulously shaped by skilled artisans,
              never machines.
            </p>

            <p className="font-roboto text-sm leading-6 text-white/90 lg:text-[14px] lg:leading-[20px]">
              We source only the world's finest materials, featuring exquisite
              cloth by Loro Piana. Our experts provide personalized
              recommendations on fabric weight, texture, and durability,
              ensuring your suit remains timelessly fashionable and comfortable
              through every season.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default CTASection;