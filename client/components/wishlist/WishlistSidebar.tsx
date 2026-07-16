"use client";

import { FiHeart } from "react-icons/fi";
import { LuPackageCheck } from "react-icons/lu";

interface WishlistCategory {
  label: string;
  count: number;
}

interface WishlistSidebarProps {
  totalItems: number;
  categories: WishlistCategory[];
}

const WishlistSidebar = ({
  totalItems,
  categories,
}: WishlistSidebarProps) => {
  return (
    <aside className="w-full border border-[#EBEBEB] bg-[#FDFCFC] p-6 lg:max-w-[378px]">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <FiHeart className="text-[22px] text-[#9A8534]" />
          <h2 className="font-roboto text-[34px] font-semibold text-[#1C1811]">
            My Wishlist
          </h2>
        </div>

        <div className="mt-8">
          <h3 className="font-bebas text-[64px] leading-none text-[#9A8534]">
            {totalItems}
          </h3>

          <p className="mt-2 font-roboto text-[22px] font-medium text-[#1C1811]">
            Items Saved
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="my-8 border-t border-[#6D6D6D]" />

      {/* Categories */}
      <div className="space-y-6">
        {categories.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between"
          >
            <span className="font-roboto text-[18px] font-medium text-[#1C1811]">
              {item.label}
            </span>

            <span className="font-roboto text-[18px] font-semibold text-[#9A8534]">
              {item.count}
            </span>
          </div>
        ))}
      </div>

      {/* Empty Card */}
      <div className="mt-10 rounded border border-[#D9C89A] p-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#9A8534]">
          {/* <LuPackageCheck className="text-[28px] text-[#9A8534]" /> */}
          <FiHeart className="text-[22px] text-[#9A8534]" />

        </div>

        <h3 className="mt-5 font-roboto text-[24px] font-semibold text-[#1C1811]">
          Love Something?
        </h3>

        <p className="mt-3 text-[14px] leading-6 text-[#666666]">
          Items in your wishlist won't be reserved. Add to cart to make them
          yours.
        </p>
      </div>
    </aside>
  );
};

export default WishlistSidebar;