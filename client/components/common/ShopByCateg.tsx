"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

import { Section, Container } from "@/components/layout/page";

interface Category {
  src: string;
  label: string;
}

interface ShopByCategoryProps {
  title?: string;
  categories: Category[];
}

const ShopByCategory = ({
  title = "Shop by Category",
  categories,
}: ShopByCategoryProps) => {
  const shouldLoop = categories.length > 5;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: shouldLoop,
    align: "start",
    dragFree: false,
    containScroll: "trimSnaps",
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const updateScrollState = useCallback((api: NonNullable<typeof emblaApi>) => {
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    updateScrollState(emblaApi);
    emblaApi.on("select", updateScrollState);
    emblaApi.on("reInit", updateScrollState);

    return () => {
      emblaApi.off("select", updateScrollState);
      emblaApi.off("reInit", updateScrollState);
    };
  }, [emblaApi, updateScrollState]);
  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  if (!categories?.length) return null;
  const showArrows = canScrollPrev || canScrollNext;

  return (
    <Section className="bg-white py-16 lg:py-24">
      <Container>
        <div className="mx-auto container-site">
          {/* Heading */}
          <div className="relative mb-8 flex items-center justify-center lg:mb-10">
            <h2 className="font-bebas font-medium text-3xl lg:text-4xl uppercase leading-none text-[#191612]">
              {title}
            </h2>

            {/* <div className="absolute right-0 hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous category"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition hover:border-neutral-900 hover:text-neutral-900"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next category"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition hover:border-neutral-900 hover:text-neutral-900"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div> */}
          </div>

          {/* Carousel */}
          <div className="relative">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="-ml-4 flex sm:-ml-6">
                {categories?.map((category, index) => (
                  <div
                    key={`${category.src}-${index}`}
                    className="min-w-0 flex-[0_0_78%] pl-4 xs:flex-[0_0_58%] sm:flex-[0_0_42%] sm:pl-6 md:flex-[0_0_32%] lg:flex-[0_0_23.5%]"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md">
                      <Image
                        src={category.src}
                        alt={category.label}
                        fill
                        sizes="(max-width: 768px) 60vw, 23vw"
                        className="object-cover"
                      />
                      <span className="absolute bottom-1 right-0 rounded-md bg-black/40 px-3 py-2 text-end  lg:text-lg font-semibold uppercase tracking-wide text-white backdrop-blur-[1px] text-sm">
                        {category.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {showArrows && (
              <>
                <button
                  type="button"
                  onClick={scrollPrev}
                  aria-label="Previous category"
                  className="absolute left-0 top-1/2 z-10 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-light bg-white text-gold shadow-sm transition hover:border-gold hover:text-gold"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={scrollNext}
                  aria-label="Next category"
                  className="absolute right-0 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border border-gold-light bg-white text-gold shadow-sm transition hover:border-gold hover:text-gold"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default ShopByCategory;
