"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Container } from "@/components/common";
import type { Product } from "@/types";
import { cn } from "@/utils";
import { ProductCard } from "./ProductCard";

interface ProductSliderProps {
  /** Eyebrow and title, rendered by the server component and placed beside the arrows. */
  heading: ReactNode;
  products: readonly Product[];
}

const ARROW_CLASS =
  "flex size-[54px] items-center justify-center rounded-full border border-ink bg-white font-display text-xl font-semibold transition-colors hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30";

export function ProductSlider({ heading, products }: ProductSliderProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 1);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 1);
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    const [first, second] = Array.from(track?.children ?? []) as HTMLElement[];
    if (!track || !first || !second) return;
    // Card width plus the gap between cards
    track.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft), behavior: "smooth" });
  };

  return (
    <>
      <Container className="flex flex-wrap items-end justify-between gap-6">
        <div>{heading}</div>
        <div className="flex gap-0">
          <button type="button" aria-label="Previous products" disabled={!canPrev} onClick={() => scrollByCard(-1)} className={ARROW_CLASS}>
            ←
          </button>
          <button type="button" aria-label="Next products" disabled={!canNext} onClick={() => scrollByCard(1)} className={ARROW_CLASS}>
            →
          </button>
        </div>
      </Container>

      {/* The track starts at the page gutter and runs off the right edge, hinting that it scrolls */}
      <div className="mx-auto mt-10 max-w-[1440px] pl-5 sm:pl-10 lg:mt-14 lg:pl-20">
        <ul
          ref={trackRef}
          onScroll={updateEdges}
          className={cn(
            "flex snap-x snap-mandatory gap-7 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            "scroll-pl-5 sm:scroll-pl-10 lg:scroll-pl-20",
          )}
        >
          {products.map((product) => (
            <li key={product.id} className="w-[260px] shrink-0 snap-start sm:w-[300px]">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
