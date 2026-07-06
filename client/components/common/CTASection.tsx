import React from "react";
import { Container, Section } from "../layout/page";

const CTASection = () => {
  return (
    <Section className="bg-white py-20 lg:py-24">
      <Container>
        <div className="mx-auto flex  items-center rounded-[2px] bg-[#1C1811] px-10 py-10 lg:px-16">
          {/* Left Content */}
          <div className="flex w-full flex-col items-center justify-center lg:w-1/2">
            <p className="font-roboto text-[20px] font-medium uppercase text-gold">
              Custom Made Suits
            </p>

            <h2 className="mt-2 text-center font-normal font-bebas text-3xl lg:text-[50px] uppercase lg:leading-[55px] text-white">
              Crafted The Right Way
            </h2>

            <div className="mt-5 flex items-center gap-5">
              <span className="h-px w-[58px] bg-gold" />

              <span className="font-roboto text-[20px] font-medium uppercase text-gold">
                Since 1989
              </span>

              <span className="h-px w-[58px] bg-gold" />
            </div>
          </div>

          {/* Divider */}
          <div className="relative hidden h-[215px] w-px bg-gold lg:block">
            <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold" />
          </div>

          {/* Right Content */}
          <div className="w-full space-y-8 pt-10 lg:w-1/2 lg:pl-16 lg:pt-0">
            <p className="font-roboto text-sm lg:text-[14px]  leading-[20px] text-white/90">
              Drape the most luxurious fabric around your shoulders and
              experience the distinction of a tailor made suit. At Ace Custom
              Tailors, every garment is a reflection of your unique physique and
              daily requirements. Whether you need a commanding Black Event
              Suit, a professional Navy Business Suit, or a versatile Grey
              Essential, our pieces are meticulously shaped by skilled artisans
              never machines.
            </p>

            <p className="font-roboto text-sm lg:text-[14px] leading-[20px] text-white/90">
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