"use client";

import Image from "next/image";

interface CollectionTab {
  id: number;
  title: string;
  slug: string;
  icon: string;
   activeIcon?: string;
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
    <div className="scrollbar-premium flex items-center gap-4 overflow-x-auto pb-3 [justify-content:safe_center]">
      {tabs.map((tab) => {
        const active = activeTab === tab.slug;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.slug)}
            className={`flex h-[46px] w-[150px] shrink-0 items-center justify-center gap-2 rounded-[3px] border transition-all duration-200
              sm:h-[58px] sm:w-[190px] sm:gap-3
              ${
                active
                  ? "border-[#8F7B2F] bg-[#8F7B2F] text-white shadow-md"
                  : "border-[#BEBEBE] bg-white text-[#444] hover:border-[#8F7B2F]"
              }`}
          >
            <Image
              src={active && tab.activeIcon ? tab.activeIcon : tab.icon}
              alt={tab.title}
              width={26}
              height={26}
              className="h-[20px] w-[20px] sm:h-[26px] sm:w-[26px]"
            />

            <span className="font-roboto text-[15px] font-medium sm:text-[18px]">
              {tab.title}
            </span>
          </button>
        );
      })}
    </div>
  );
}