"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product, ProductBadgeTone } from "@/types";
import { cn } from "@/utils";

const BADGE_STYLES: Record<ProductBadgeTone, string> = {
  bestSeller: "bg-white text-gold-800",
  sale: "bg-err text-white",
  new: "bg-ink text-white",
  rental: "bg-gold-600 text-white",
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { category, name, badge, price, image } = product;
  const [liked, setLiked] = useState(false);

  return (
    <article className="group flex flex-col gap-3.5 pt-2.5">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-n-300/40">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 640px) 300px, 260px"
          quality={80}
          className="object-cover"
          style={{ objectPosition: image.position }}
        />
        <span
          className={cn(
            "absolute left-3.5 top-3.5 rounded-[2px] px-2.5 py-1.5 text-[11px] font-medium uppercase leading-4 tracking-[0.16em]",
            BADGE_STYLES[badge.tone],
          )}
        >
          {badge.label}
        </span>
        <button
          type="button"
          aria-label={liked ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
          aria-pressed={liked}
          onClick={() => setLiked((v) => !v)}
          className="absolute right-3 top-3 flex size-[38px] items-center justify-center rounded-full bg-white"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden className={cn(liked ? "fill-err stroke-err" : "fill-none stroke-ink")}>
            <path
              d="M9 15C9 15 3.75 11.7 3.75 7.5C3.757 6.894 3.947 6.303 4.296 5.807C4.646 5.312 5.137 4.933 5.705 4.722C6.274 4.511 6.893 4.477 7.481 4.625C8.069 4.772 8.599 5.095 9 5.55C9.401 5.095 9.931 4.772 10.519 4.625C11.107 4.477 11.726 4.511 12.295 4.722C12.863 4.933 13.355 5.312 13.704 5.807C14.053 6.303 14.243 6.894 14.25 7.5C14.25 11.7 9 15 9 15Z"
              strokeWidth="1.125"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          type="button"
          className="absolute inset-x-3.5 bottom-3.5 flex h-[46px] items-center justify-center rounded-full bg-white text-[11.5px] font-semibold uppercase tracking-[0.1em] opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-100"
        >
          Quick add →
        </button>
      </div>

      <div className="relative flex flex-col gap-0.5 rounded-[4px] rounded-bl-[22px] border border-n-300 bg-white pb-3.5 pl-10 pr-[18px] pt-4">
        <span aria-hidden className="absolute left-3.5 top-[19px] size-[11px] rounded-full border-[1.5px] border-[#a9a59c] bg-[#f4f2ed]" />
        <p className="text-[10.5px] font-medium uppercase leading-4 tracking-[0.16em] text-n-600">{category}</p>
        <h3 className="font-display text-2xl font-semibold leading-7">{name}</h3>
        <p className="flex flex-wrap gap-x-3 text-[17px] font-semibold leading-[22px]">
          {price.map((part) => (
            <span key={part.text} className={part.sale ? "text-err" : undefined}>
              {part.text}
            </span>
          ))}
        </p>
      </div>
    </article>
  );
}
