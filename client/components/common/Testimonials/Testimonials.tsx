"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Section, Container } from "@/components/layout/page";
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "@/data/customMadeSuits";
import Image from "next/image";

const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    dragFree: false,
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <Section className="bg-white  py-16 lg:py-24">
      <Container>
        <div className="mx-auto">
          {/* Heading */}

          <div className="text-center">
            <div className="mb-5 text-center ">
              <div className="flex flex-col items-center">
                <p className="font-roboto text-[20px] font-medium uppercase text-gold">
                  Testimonials
                </p>
                <span className="mt-3 h-[2px] w-[90px] bg-gold rounded-full" />
              </div>
            </div>

            <h2 className="font-bebas text-3xl lg:text-[36px] lg:leading-[55px] tracking-normal uppercase text-[#191612] font-medium">
              Our Happy Customer&apos;s Lovable Words
            </h2>
          </div>

          {/* Carousel */}

          <div className="relative mt-20">
            {/* Previous */}

            <button
              onClick={scrollPrev}
              className="absolute -left-6 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-white transition rounded-full hover:bg-black hover:text-white"
              // className="relative flex h-12 w-12 items-center justify-center shrink-0"
            >
              {/* <ChevronLeft size={24} /> */}
              <Image
                src="/images/custom-made/icons/Ellipse 640.svg"
                alt=""
                fill
                className="pointer-events-none "
              />
              <Image
                src="/images/custom-made/icons/Vector.svg"
                alt="Previous"
                width={12}
                height={20}
                className="h-5 w-auto rotate-180"
              />
            </button>

            {/* Embla */}

            <div ref={emblaRef} className="overflow-hidden">
              <div className="flex">
                {testimonials.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className="
                      min-w-0
                      flex-[0_0_100%]
                      px-5

                      md:flex-[0_0_50%]

                      xl:flex-[0_0_25%]
                    "
                  >
                    <TestimonialCard {...testimonial} />
                  </div>
                ))}
              </div>
            </div>

            {/* Next */}

            <button
              onClick={scrollNext}
              // className="absolute -right-6 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-white transition hover:bg-gold hover:text-white"
              className="absolute -right-6 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-white transition rounded-full hover:bg-black hover:text-white"
            >
              <Image
                src="/images/custom-made/icons/Ellipse 640.svg"
                alt=""
                fill
                className="pointer-events-none"
              />
              {/* <ChevronRight size={24} /> */}
              <Image
                src="/images/custom-made/icons/Vector.svg"
                alt="Next"
                width={12}
                height={20}
                className="h-5 w-auto"
              />
            </button>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Testimonials;
