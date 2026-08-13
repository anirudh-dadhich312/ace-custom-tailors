"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getMe } from "@/lib/strapi";

export default function DashboardHeader() {
  const { user, token } = useAuth();
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    if (!token) return;
    let active = true;
    getMe(token).then((me) => {
      if (active && me?.firstName) setFirstName(me.firstName);
    });
    return () => {
      active = false;
    };
  }, [token]);

  // TODO: remove dummy fallback once this page is gated behind real auth again.
  const displayName = firstName || user?.username || "John Smith";

  return (
    <section>
      <p className="font-roboto text-[13px] font-bold uppercase tracking-wide text-[#1B1B1B]">
        My Account
      </p>

      <h1 className="mt-2 font-roboto text-[22px] font-semibold text-[#1E1E1E] sm:text-[24px]">
        Welcome Back, <span className="text-[#9B8538]">{displayName}</span>
      </h1>

      <p className="mt-1 font-roboto text-[14px] text-[#6F6F6F]">
        Here&rsquo;s what&rsquo;s happening with your account today.
      </p>
    </section>
  );
}
