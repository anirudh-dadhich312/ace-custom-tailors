"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductSection } from "@/app/shop/[slug]/types";

interface ProductAccordionProps {
  sections: ProductSection[];
}

const SECTION_ICONS: Record<string, string> = {
  description: "/images/custom-made/icons/Group 1580.svg",
  fabric: "/images/custom-made/icons/Group 1581.svg",
  instruction: "/images/custom-made/icons/Vector (4).svg",
  shipping: "/images/custom-made/icons/Vector (1).svg",
};

export default function ProductAccordion({ sections }: ProductAccordionProps) {
  const [openId, setOpenId] = useState<ProductSection["id"] | null>(
    sections[0]?.id ?? null,
  );

  return (
    <div className="overflow-hidden rounded-md border border-[#D8D8D8]">
      {sections?.map((section, index) => {
        const isOpen = openId === section.id;

        return (
          <div
            key={section.id}
            className={index !== 0 ? "border-t border-[#D8D8D8]" : ""}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : section.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between px-5 py-5 transition-colors hover:bg-neutral-50"
            >
              <div className="flex items-center gap-5">
                <Image
                  src={SECTION_ICONS[section.id]}
                  alt={section.title}
                  width={28}
                  height={30}
                />

                <span className="font-bebas text-[24px] leading-none tracking-normal text-black md:text-[34px]">
                  {section.title}
                </span>
              </div>

              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#B6A567] text-lg font-semibold text-white">
                {isOpen ? "−" : "+"}
              </div>
            </button>

            {isOpen && (
              <div className="border-t border-[#D8D8D8] px-20 pb-6 pt-5">
                <p className="max-w-4xl font-roboto text-[16px] leading-7 text-[#444444]">
                  {section.content}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
