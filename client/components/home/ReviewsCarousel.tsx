"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TestimonialCard from "@/components/common/Testimonials/TestimonialCard";

export interface CarouselReview {
  review: string;
  name: string;
  location: string;
  image: string;
}

// Client carousel that renders reviews in the Testimonials card design.
// Fed by the server-side GoogleReviews component.
export default function ReviewsCarousel({
  reviews,
}: {
  reviews: CarouselReview[];
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: reviews.length > 1,
    align: "start",
    dragFree: false,
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  if (reviews.length === 0) return null;

  return (
    <div className="relative mt-12 pr-4 pl-4">
      <button
        onClick={scrollPrev}
        aria-label="Previous review"
        className="absolute -left-[10px] top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-white text-gold transition hover:bg-gold hover:text-white"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {reviews.map((r, i) => (
            <div
              key={`${r.name}-${i}`}
              className="min-w-0 flex-[0_0_100%] md:flex-[0_0_50%] xl:flex-[0_0_25%]"
            >
              <TestimonialCard
                review={r.review}
                name={r.name}
                location={r.location}
                image={r.image}
              />
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={scrollNext}
        aria-label="Next review"
        className="absolute -right-[10px] top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-white text-gold transition hover:bg-gold hover:text-white"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}
