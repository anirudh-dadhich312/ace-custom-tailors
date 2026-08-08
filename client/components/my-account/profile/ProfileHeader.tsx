"use client";

import {
  CalendarDays,
  Mail,
  Phone,
  ShoppingBag,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getOrdersByEmail, getMe } from "@/lib/strapi";

export default function ProfileHeader() {
  const { user, token } = useAuth();
  const displayName = user?.username || "Your Account";
  const email = user?.email || "—";
  const initial = displayName.charAt(0).toUpperCase();
  const [orderCount, setOrderCount] = useState<number | null>(null);
  const [phone, setPhone] = useState<string>("");

  // Real order count for the logged-in user.
  useEffect(() => {
    if (!user?.email) return;
    let active = true;
    getOrdersByEmail(user.email, token ?? undefined).then((rows) => {
      if (active) setOrderCount(rows.length);
    });
    return () => {
      active = false;
    };
  }, [user, token]);

  // Show the user's real phone number if they've saved one.
  useEffect(() => {
    if (!token) return;
    let active = true;
    getMe(token).then((me) => {
      if (active && me?.phone) setPhone(me.phone);
    });
    return () => {
      active = false;
    };
  }, [token]);

  return (
    <section className="border border-[#E6E6E6] bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-[1.8fr_1fr_1fr_auto]">

        {/* User */}
        <div className="flex items-center gap-5 border-b border-r border-[#ECECEC] p-6 lg:border-b-0">
          <div className="flex h-[74px] w-[74px] items-center justify-center overflow-hidden rounded-full bg-[#EAE5D6] text-[28px] font-semibold text-[#8A7A2A]">
            {initial}
          </div>

          <div>
            <h2 className="font-roboto text-[28px] font-medium text-[#222]">
              {displayName}
            </h2>

            <div className="mt-2 flex items-center gap-2">
              <Mail size={15} className="text-[#B0B0B0]" />

              <span className="text-[14px] text-[#8B8B8B]">{email}</span>
            </div>

            <div className="mt-2 flex items-center gap-2">
              <Phone size={15} className="text-[#B0B0B0]" />

              {phone ? (
                <span className="text-[14px] text-[#8B8B8B]">{phone}</span>
              ) : (
                <span className="text-[14px] text-[#8B8B8B]">
                  Add your phone number below
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Member Since */}
        <div className="flex flex-col items-center justify-center border-b border-r border-[#ECECEC] p-6 lg:border-b-0">
          <CalendarDays
            size={26}
            className="mb-3 text-[#A18B37]"
          />

          <p className="text-[15px] text-[#8A8A8A]">
            Member
          </p>

          <span className="mt-1 text-[16px] font-medium text-[#333]">
            Active
          </span>
        </div>

        {/* Orders */}
        <div className="flex flex-col items-center justify-center border-b border-r border-[#ECECEC] p-6 lg:border-b-0">
          <ShoppingBag
            size={26}
            className="mb-3 text-[#A18B37]"
          />

          <p className="text-[15px] text-[#8A8A8A]">
            Total Orders
          </p>

          <span className="mt-1 text-[16px] font-medium text-[#333]">
            {orderCount === null
              ? "…"
              : `${orderCount} Order${orderCount === 1 ? "" : "s"}`}
          </span>
        </div>

        {/* Button */}
        <div className="flex items-center justify-center p-6">
          <a
            href="/my-account/change-password"
            className="rounded border border-[#A18B37] px-5 py-2 font-medium text-[#A18B37] transition hover:bg-[#A18B37] hover:text-white"
          >
            Change Password
          </a>
        </div>

      </div>
    </section>
  );
}