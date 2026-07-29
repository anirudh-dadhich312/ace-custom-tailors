"use client";

import Image from "next/image";

interface CollectionTab {
  id: number;
  title: string;
  slug: string;
  icon: string;
}

interface SuitTabsProps {
  tabs: CollectionTab[];
  activeTab: string;
  onTabChange: (slug: string) => void;
}

export default function SuitTabs({
  tabs,
  activeTab,
  onTabChange,
}: SuitTabsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {tabs.map((tab) => {
        const active = activeTab === tab.slug;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.slug)}
            className={`flex h-[58px] w-[190px] items-center justify-center gap-3 rounded-[3px] border transition-all duration-200
              ${
                active
                  ? "border-[#8F7B2F] bg-[#8F7B2F] text-white shadow-md"
                  : "border-[#BEBEBE] bg-white text-[#444] hover:border-[#8F7B2F]"
              }`}
          >
            <Image
              src={tab.icon}
              alt={tab.title}
              width={26}
              height={26}
              className={active ? "brightness-0 invert" : ""}
            />

            <span className="font-roboto text-[18px] font-medium">
              {tab.title}
            </span>
          </button>
        );
      })}
    </div>
  );
}