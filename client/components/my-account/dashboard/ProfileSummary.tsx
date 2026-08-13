"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Mail, Phone, Pencil, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getMe } from "@/lib/strapi";

export default function ProfileSummary() {
  const { user, token, logout } = useAuth();
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (!token) return;
    let active = true;
    getMe(token).then((me) => {
      if (!active || !me) return;
      if (me.firstName) setFirstName(me.firstName);
      if (me.lastName) setLastName(me.lastName);
      if (me.phone) setPhone(me.phone);
    });
    return () => {
      active = false;
    };
  }, [token]);

  // TODO: remove dummy fallbacks once this page is gated behind real auth
  // again — they only show up when there's no logged-in session, so the
  // design can be reviewed while /my-account is public for testing.
  const isGuest = !user?.email;
  const displayName =
    [firstName, lastName].filter(Boolean).join(" ") ||
    user?.username ||
    (isGuest ? "John Smith" : "Your Account");
  const displayEmail = user?.email || (isGuest ? "john.smith00@gmail.com" : "—");
  const displayPhone = phone || (isGuest ? "+1 (555) 123 456-7" : "");
  const initial = displayName.trim().charAt(0).toUpperCase() || "?";

  return (
    <div className="w-full self-start border border-[#E6E6E6] bg-white p-6 lg:w-[340px]">
      <h2 className="font-roboto text-[20px] font-medium text-[#1E1E1E]">My Profile</h2>

      <div className="mt-4 flex items-center gap-4">
        <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full bg-[#F5F2E8] font-roboto text-[20px] font-medium text-[#A89552]">
          {initial}
        </div>

        <div className="min-w-0">
          <p className="truncate font-roboto text-[17px] font-medium text-[#222]">
            {displayName}
          </p>

          <div className="mt-1 flex items-center gap-2">
            <Mail size={13} className="shrink-0 text-[#B0B0B0]" />
            <span className="truncate text-[13px] text-[#8B8B8B]">{displayEmail}</span>
          </div>

          <div className="mt-1 flex items-center gap-2">
            <Phone size={13} className="shrink-0 text-[#B0B0B0]" />
            <span className="truncate text-[13px] text-[#8B8B8B]">
              {displayPhone || "Add your phone number"}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 flex gap-2">
        <Link
          href="/my-account/profile"
          className="inline-flex items-center gap-2 border border-[#9B8538] px-4 py-2 text-[13px] font-medium text-[#9B8538] transition hover:bg-[#9B8538] hover:text-white"
        >
          <Pencil size={13} />
          Edit Profile
        </Link>

        <button
          type="button"
          onClick={() => {
            logout();
            router.push("/");
          }}
          className="inline-flex items-center gap-2 border border-[#D9534F] px-[23px] py-2 text-[13px] font-medium text-[#D9534F] transition hover:bg-[#D9534F] hover:text-white"
        >
          <LogOut size={13} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
