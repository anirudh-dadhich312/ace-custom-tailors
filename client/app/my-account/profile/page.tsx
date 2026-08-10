"use client";

import { PageShell } from "@/components/layout/page";

import AccountBanner from "@/components/my-account/AccountBanner";
import AccountSidebar from "@/components/my-account/AccountSidebar";

import ProfileHeader from "@/components/my-account/profile/ProfileHeader";
import PersonalInformation from "@/components/my-account/profile/PersonalInformation";
import AddressSection from "@/components/my-account/profile/AddressSection";
import MeasurementsSection from "@/components/my-account/profile/MeasurementsSection";
import PreferencesSection from "@/components/my-account/profile/PreferencesSection";

import { SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";


const TRUST_BADGES = [
  {
    title: "FREE SHIPPING",
    body: "Free shipping on all US order or order above $200.",
    icon: "/images/custom-made/icons/Shopicon.svg",
  },
  {
    title: "30 DAYS RETURN",
    body: "Simply return it within 30 days for an exchange.",
    icon: "/images/custom-made/icons/Group 1590.svg",
  },
  {
    title: "100% PAYMENT SECURE",
    body: "We ensure secure payment with PEV",
    icon: "/images/custom-made/icons/Group 1596.svg",
  },
  {
    title: "24/7 CUSTOMER SUPPORT",
    body: "Always here to answer your questions.",
    icon: "/images/custom-made/icons/Group.svg",
  },
] as const;

export default function ProfilePage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isAuthenticated, hydrated } = useAuth();
  const router = useRouter();

  // Guard: redirect guests to sign-in once the session has hydrated.
  useEffect(() => {
    if (hydrated && !isAuthenticated) router.replace("/sign-in");
  }, [hydrated, isAuthenticated, router]);

  if (!hydrated) {
    return (
      <main className="container-site py-20 text-center">
        <p className="text-neutral-500">Loading…</p>
      </main>
    );
  }
  if (!isAuthenticated) {
    return (
      <main className="container-site py-20 text-center">
        <p className="text-neutral-500">Redirecting to sign in…</p>
      </main>
    );
  }

  return (
    <main className="bg-[#F8F8F8] py-10">
      <PageShell>
        {/* Banner */}
        <AccountBanner />

        {/* Mobile Sidebar Button */}
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="flex items-center gap-2 rounded-md border bg-white px-4 py-2"
          >
            <SlidersHorizontal className="h-4 w-4" />
            My Account
          </button>
        </div>

        {/* Mobile Drawer */}
        {isSidebarOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/40"
              onClick={() => setIsSidebarOpen(false)}
            />

            <div className="fixed left-0 top-0 z-50 h-full w-[300px] bg-white shadow-xl">
              <div className="flex items-center justify-between border-b p-5">
                <h2 className="text-lg font-semibold">
                  My Account
                </h2>

                <button onClick={() => setIsSidebarOpen(false)}>
                  <X />
                </button>
              </div>

              <div className="p-5">
                <AccountSidebar />
              </div>
            </div>
          </>
        )}

        {/* Main Layout */}
        <div className="mt-2 flex flex-col gap-6 lg:flex-row">
          {/* Sidebar */}
          <aside className="hidden w-[250px] shrink-0 lg:block">
            <AccountSidebar />
          </aside>

          {/* Content */}
          <div className="flex-1 space-y-6">
            <ProfileHeader />

            <PersonalInformation />

            <div id="addresses" className="scroll-mt-28">
              <AddressSection />
            </div>

            <div id="measurements" className="scroll-mt-28">
              <MeasurementsSection />
            </div>

            <PreferencesSection />
          </div>
        </div>

          <section className="py-8">
                  <div className="mx-auto w-[92%] max-w-[1280px]">
                    <div className="rounded-[4px] bg-[#24211E] px-4 py-8 sm:px-6 sm:py-10 lg:px-0">
                      <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:gap-y-0">
                        {TRUST_BADGES.map((badge, index) => (
                          <div
                            key={badge.title}
                            className={`
                      relative flex flex-col items-center text-center
                      px-3 sm:px-5 lg:px-10
                      ${
                        index !== TRUST_BADGES.length - 1
                          ? "md:after:absolute md:after:right-0 md:after:top-1/2 md:after:h-[80px] lg:after:h-[110px] md:after:-translate-y-1/2 md:after:border-r md:after:border-dashed md:after:border-[#B6A772]"
                          : ""
                      }
                    `}
                          >
                            <Image
                              src={badge.icon}
                              alt={badge.title}
                              width={42}
                              height={42}
                              className="mb-4 h-8 w-8 sm:h-10 sm:w-10 lg:mb-5 lg:h-[42px] lg:w-[42px]"
                            />
                            
        
                            <h3 className="font-roboto text-[13px] font-semibold uppercase leading-tight text-white sm:text-[15px] lg:text-[16px]">
                              {badge.title}
                            </h3>
        
                            <p className="mt-2 max-w-[180px] font-roboto text-[12px] leading-5 text-[#D4D4D4] sm:mt-3 sm:text-[13px] sm:leading-6 lg:text-[14px] lg:leading-[22px]">
                              {badge.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
      </PageShell>
    </main>
  );
}