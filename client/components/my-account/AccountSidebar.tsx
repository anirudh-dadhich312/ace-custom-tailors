"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { sidebarItems } from "./sidebar-data";
import { useAuth } from "@/context/AuthContext";
import clsx from "clsx";

export default function AccountSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const baseClass =
    "flex h-[62px] w-full items-center gap-5 border-b border-[#ECECEC] px-6 transition-all";

  const handleLogout = () => {
    logout(); // clears token + user + localStorage session
    router.push("/"); // land on home, NOT /account
  };

  return (
    <aside className="overflow-hidden border border-[#E8E8E8] bg-white">
      {sidebarItems.map(({ title, href, icon: Icon, action }) => {
        const active = pathname === href;
        const iconEl = (
          <Icon
            size={21}
            strokeWidth={1.8}
            className={active ? "text-[#9B8538]" : "text-[#2D2D2D]"}
          />
        );
        const label = (
          <span className="font-roboto text-[16px]">{title}</span>
        );

        // The Logout item must actually sign the user out — not navigate.
        if (action === "logout") {
          return (
            <button
              key={title}
              type="button"
              onClick={handleLogout}
              className={clsx(
                baseClass,
                "text-left text-[#3D3D3D] hover:bg-[#FAFAFA]",
              )}
            >
              {iconEl}
              {label}
            </button>
          );
        }

        return (
          <Link
            key={title}
            href={href}
            className={clsx(
              baseClass,
              active
                ? "bg-[#FAF8F2] font-semibold text-[#1B1B1B]"
                : "text-[#3D3D3D] hover:bg-[#FAFAFA]",
            )}
          >
            {iconEl}
            {label}
          </Link>
        );
      })}
    </aside>
  );
}
