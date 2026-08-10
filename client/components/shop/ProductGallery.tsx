"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import type { Product } from "@/types/shop";
import { useWishlist } from "@/context/WishlistContext";

interface ProductGalleryProps {
  images: string[];
  productName: string;
  // Full product record for the wishlist toggle — the heart is hidden when
  // this isn't provided, since toggling requires more than just the images.
  wishlistProduct?: Product;
}

export default function ProductGallery({
  images,
  productName,
  wishlistProduct,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { isInWishlist, toggle } = useWishlist();
  const isFavorite = wishlistProduct
    ? isInWishlist(wishlistProduct.id)
    : false;

  // A Strapi product with no media maps to images: [] — never pass an empty/
  // undefined src to next/image (it throws). Fall back to the placeholder.
  const gallery = images && images.length > 0 ? images : ["/images/no_image.jpg"];
  const mainSrc = gallery[activeIndex] ?? gallery[0];

  return (
    <div className="grid gap-4 lg:grid-cols-[120px_1fr]">
    {/* Thumbnails */}
    <div
  className="
    order-2
    flex
    gap-3
    overflow-x-auto
    scrollbar-hide
    sm:order-1
    sm:w-[120px]
    sm:flex-col
    sm:overflow-x-hidden
    sm:overflow-y-auto
    sm:max-h-[650px]
  "
>
  {/* thumbnails */}

      {gallery.map((src, index) => (
        <button
          key={`${src}-${index}`}
          onClick={() => setActiveIndex(index)}
          className={`relative h-36 w-28 shrink-0 overflow-hidden rounded-md border ${
            activeIndex === index
              ? "border-black ring-1 ring-black"
              : "border-neutral-300"
          }`}
        >
          <Image
            src={src}
            alt=""
            fill
            className="object-cover"
          />
        </button>
      ))}
    </div>
  
    {/* Main Image */}
    <div
  className="
    order-1
    relative
    h-[380px]
    w-full
    overflow-hidden
    rounded-lg
    bg-neutral-100
    sm:order-2
    sm:h-[500px]
    lg:h-[650px]
  "
>
      <Image
        src={mainSrc}
        alt={productName}
        fill
        className="object-cover object-top"
      />

      {wishlistProduct && (
        <button
          type="button"
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isFavorite}
          onClick={() => toggle(wishlistProduct)}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm transition-colors hover:bg-white"
        >
          <Heart
            className={`h-5 w-5 ${
              isFavorite ? "fill-[#7C6B29] text-[#7C6B29]" : "text-neutral-600"
            }`}
          />
        </button>
      )}
    </div>
  </div>
  );
}