"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Section, Container } from "@/components/layout/page";

interface Category {
  src: string;
  label: string;
  href?: string;
}

interface ShopByCategoryProps {
  title?: string;
  categories: Category[];
}

const MIN_SLIDES_FOR_LOOP = 8;

const ShopByCategory = ({
  title = "Shop by Category",
  categories,
}: ShopByCategoryProps) => {
  // Agar categories kam hain to duplicate karke loop ke layak count bana do
  const displayCategories =
    categories?.length > 0 && categories.length < MIN_SLIDES_FOR_LOOP
      ? Array.from(
          { length: Math.ceil(MIN_SLIDES_FOR_LOOP / categories.length) },
          () => categories,
        ).flat()
      : categories;

  const autoplay = useRef(
    Autoplay({
      delay: 2500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: false,
      containScroll: "trimSnaps",
    },
    [autoplay.current],
  );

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
    autoplay.current.reset();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
    autoplay.current.reset();
  }, [emblaApi]);

  if (!categories?.length) return null;

  // const showArrows = canScrollPrev || canScrollNext;

  return (
    <Section className="bg-white pb-20">
      <Container className ="container-site">
        {/* <div className="container-site"> */}
          {/* Heading */}
          <div className="relative mb-8 flex items-center justify-center lg:mb-10">
            <h2 className="font-bebas  text-2xl sm:text-3xl md:text-4xl uppercase leading-none text-[#191612]">
              {title}
            </h2>
          </div>

          {/* Carousel */}
          <div className="relative">
            {/* Previous */}
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous category"
              className="absolute -left-[10px] top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-white text-gold transition hover:bg-gold hover:text-white"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Embla */}
            <div ref={emblaRef} className="overflow-hidden">
              <div className="-ml-4 flex sm:-ml-6">
                {displayCategories.map((category, index) => {
                  const tile = (
                    <div className="group relative aspect-[4/5] w-full overflow-hidden">
                      <Image
                        src={category.src}
                        alt={category.label}
                        fill
                        sizes="(max-width: 768px) 60vw, 23vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute bottom-0 right-0 rounded-md bg-black/40 px-3 py-2 text-end text-sm font-semibold uppercase tracking-wide text-white backdrop-blur-[1px] lg:text-lg">
                        {category.label}
                      </span>
                    </div>
                  );
                  return (
                    <div
                      key={`${category.src}-${index}`}
                      className="min-w-0 flex-[0_0_78%] pl-4 xs:flex-[0_0_58%] sm:flex-[0_0_42%] sm:pl-6 md:flex-[0_0_32%] lg:flex-[0_0_23.5%]"
                    >
                      {category.href ? (
                        <Link href={category.href} aria-label={category.label}>
                          {tile}
                        </Link>
                      ) : (
                        tile
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Next */}
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next category"
              className="absolute -right-[10px] top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-white text-gold transition hover:bg-gold hover:text-white"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        {/* </div> */}
      </Container>
    </Section>
  );
};

export default ShopByCategory;
