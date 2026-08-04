"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({
  images,
  productName,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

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
    </div>
  </div>
  );
}