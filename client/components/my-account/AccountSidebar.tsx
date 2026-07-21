"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarItems } from "./sidebar-data";
import clsx from "clsx";

export default function AccountSidebar() {
  const pathname = usePathname();

  return (
    <aside className="overflow-hidden border border-[#E8E8E8] bg-white">
      {sidebarItems.map(({ title, href, icon: Icon }) => {
        const active = pathname === href;

        return (
          <Link
            key={title}
            href={href}
            className={clsx(
              "flex h-[62px] items-center gap-5 border-b border-[#ECECEC] px-6 transition-all",
              active
                ? "bg-[#FAF8F2] font-semibold text-[#1B1B1B]"
                : "text-[#3D3D3D] hover:bg-[#FAFAFA]",
            )}
          >
            <Icon
              size={21}
              strokeWidth={1.8}
              className={active ? "text-[#9B8538]" : "text-[#2D2D2D]"}
            />

            <span className="font-roboto text-[16px]">
              {title}
            </span>
          </Link>
        );
      })}
    </aside>
  );
}