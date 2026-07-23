"use client";

import Image from "next/image";
import clsx from "clsx";

interface Props {
  image: string;
  title: string;
  subtitle?: string;
  selected: boolean;
  onClick: () => void;
}

export default function OptionCard({
  image,
  title,
  subtitle,
  selected,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "flex h-[152px] w-[109px] flex-col items-center border bg-white transition-all",
        selected
          ? "border-[#9B8538] shadow-[0_3px_8px_rgba(0,0,0,0.18)]"
          : "border-[#E6E6E6] hover:border-[#9B8538]"
      )}
      style={{ borderRadius: 2 }}
    >
      {/* Image */}
      <div className="relative mt-[10px] h-[91px] w-[89px]">
        <Image
          src={image}
          alt={title}
          fill
          className="object-contain"
        />
      </div>

      {/* Text */}
      <div className="mt-2 px-2 text-center">
        <h3 className="font-roboto text-[14px] font-semibold leading-[18px] text-[#171717]">
          {title}
        </h3>

        {subtitle && (
          <p className="mt-1 text-[10px] leading-[12px] text-[#8C8C8C]">
            {subtitle}
          </p>
        )}
      </div>
    </button>
  );
}