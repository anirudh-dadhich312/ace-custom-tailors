"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Section, Container } from "@/components/layout/page";
import TestimonialCard from "./TestimonialCard";
import { testimonials as staticTestimonials } from "@/data/customMadeSuits";
import { getTestimonialCards } from "@/lib/strapi";
interface TestimonialsnProps {
  sectionClassName?: string;
}
const Testimonials = (
  {
    sectionClassName = "",
  }
) => {
  // Live testimonials from Strapi (approved only); fall back to the bundled
  // list so the carousel always renders.
  const [testimonials, setTestimonials] = useState(staticTestimonials);
  useEffect(() => {
    getTestimonialCards().then((rows) => {
      if (rows.length) setTestimonials(rows as typeof staticTestimonials);
    });
  }, []);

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
    <Section className={sectionClassName}>
      <Container>
        <div className="container-site">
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

          <div className="relative mt-20 pr-4 pl-4">
            {/* Previous */}

            <button
              onClick={scrollPrev}
              aria-label="Previous testimonial"
              className="absolute -left-[10px] top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-gold bg-white transition rounded-full text-gold hover:bg-gold hover:text-white"
              // className="relative flex h-12 w-12 items-center justify-center shrink-0"
            >
              
              {/* <Image
                src="/images/custom-made/icons/Ellipse 640.svg"
                alt=""
                fill
                className="pointer-events-none "
              /> */}
              <ChevronLeft className="h-6 w-6" />
              {/* <Image
                src="/images/custom-made/icons/Vector.svg"
                alt="Previous"
                width={12}
                height={20}
                className="h-3 w-3 rotate-180"
              /> */}
            </button>

            {/* Embla */}

            <div ref={emblaRef} className="overflow-hidden">
              <div className="flex">
                {testimonials.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className=" min-w-0 flex-[0_0_100%]  md:flex-[0_0_50%] xl:flex-[0_0_25%] "
                  >
                    <TestimonialCard {...testimonial} />
                  </div>
                ))}
              </div>
            </div>

            {/* Next */}

            <button
              onClick={scrollNext}
              aria-label="Next testimonial"
              // className="absolute -right-6 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-white transition hover:bg-gold hover:text-white"
              className="absolute -right-[10px] top-1/2 z-20 flex h-8 w-8  -translate-y-1/2 items-center justify-center border border-gold bg-white transition rounded-full text-gold hover:bg-gold hover:text-white"
            >
              {/* <Image
                src="/images/custom-made/icons/Ellipse 640.svg"
                alt=""
                fill
                className="pointer-events-none"
              /> */}
              <ChevronRight className="h-6 w-6" />
              {/* <Image
                src="/images/custom-made/icons/Vector.svg"
                alt="Next"
                width={5}
                height={20}
                className="h-3 w-3"
              /> */}
            </button>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Testimonials;
