"use client";

import { PageShell } from "@/components/layout/page";

import DashboardHeader from "@/components/my-account/dashboard/DashboardHeader";
import SummaryCards from "@/components/my-account/dashboard/SummaryCards";
import RecentOrders from "@/components/my-account/dashboard/RecentOrders";
import ProfileSummary from "@/components/my-account/dashboard/ProfileSummary";
import MeasurementsSummary from "@/components/my-account/dashboard/MeasurementsSummary";
import UpcomingAppointment from "@/components/my-account/dashboard/UpcomingAppointment";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function MyAccountPage() {
  const { isAuthenticated, hydrated } = useAuth();
  const router = useRouter();

  // Guard: redirect guests to sign-in once the session has hydrated — same
  // pattern as /my-account/profile and /my-account/orders.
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
    <main className="bg-white py-10">
      <PageShell>
        <div className="space-y-6">
          <DashboardHeader />

          <SummaryCards />

          <div className="flex flex-col gap-6 lg:flex-row">
            <RecentOrders />
            <ProfileSummary />
          </div>

          <div className="flex flex-col gap-6 lg:flex-row">
            <MeasurementsSummary />
            <UpcomingAppointment />
          </div>
        </div>
      </PageShell>
    </main>
  );
}
