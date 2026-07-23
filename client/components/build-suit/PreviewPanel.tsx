"use client";

import { useState } from "react";
import Image from "next/image";

const thumbnails = [
  "/images/build-suit/main-suit.png",
  "/images/build-suit/side.png",
  "/images/build-suit/back.png",
  "/images/build-suit/vest.png",
];

export default function PreviewPanel() {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <aside
      className="
        w-full
        bg-[#FAFAFA]
        border-t
        lg:border-t-0
        lg:border-l
        border-[#E6E6E6]
        lg:w-[485px]
        lg:h-[640px]
      "
    >
      {/* Main Preview */}
      <div
        className="
          relative
          h-[320px]
          sm:h-[400px]
          lg:h-[443px]
          w-full
          border-b
          border-[#E6E6E6]
        "
      >
        <Image
          src={thumbnails[selectedImage]}
          alt="Suit Preview"
          fill
          priority
          className="object-contain p-4 lg:p-5"
        />
      </div>

      {/* Thumbnails */}
      <div className="-mt-6 flex justify-center gap-3 sm:gap-5">
        {thumbnails.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`
              relative
              h-[60px]
              w-[50px]
              sm:h-[70px]
              sm:w-[60px]
              overflow-hidden
              border
              bg-white
              shadow-sm
              transition
              ${
                selectedImage === index
                  ? "border-[#9B8538]"
                  : "border-[#DDDDDD]"
              }
            `}
          >
            <Image
              src={image}
              alt={`View ${index + 1}`}
              fill
              className="object-contain p-1"
            />
          </button>
        ))}
      </div>

      {/* Price */}
      <div className="px-5 py-6 text-center sm:px-8 sm:py-7">
        <h4 className="font-roboto text-[18px] font-semibold text-[#171717] sm:text-[20px]">
          Estimated price
        </h4>

        <p className="mt-2 font-roboto text-[34px] font-bold leading-none text-[#171717] sm:text-[40px]">
          $1295
        </p>

        <p className="mx-auto mt-4 max-w-[300px] text-[14px] leading-6 text-[#777777] sm:text-[16px]">
          Price may vary based on fabric and customizations
        </p>
      </div>
    </aside>
  );
}