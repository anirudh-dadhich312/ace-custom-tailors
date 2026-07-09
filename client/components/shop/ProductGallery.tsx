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

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      {/* Thumbnail rail */}
      <div className="flex shrink-0 gap-3 overflow-x-auto sm:flex-col sm:overflow-visible">
        {images?.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Show image ${index + 1} of ${productName}`}
            aria-current={activeIndex === index}
            className={`relative h-36 w-28 shrink-0 overflow-hidden rounded-md border transition
              ${
                activeIndex === index
                  ? "border-neutral-900 ring-1 ring-neutral-900"
                  : "border-neutral-200 hover:border-neutral-400"
              }`}
          >
            <Image
              src={src}
              alt={`${productName} thumbnail ${index + 1}`}
              fill
              // width={100}
              // height={100}
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div
        className="relative  h-[380px]
      sm:h-[500px]
      lg:h-[650px] 
      w-full 
      overflow-hidden 
      rounded-lg 
      bg-neutral-100"
      >
        <Image
          src={images[activeIndex]}
          alt={`${productName} — view ${activeIndex + 1}`}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
