"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingBag, Ruler, CalendarDays, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import {
  getMe,
  getOrdersByEmail,
  getAppointmentsByEmail,
  type CustomerAppointment,
} from "@/lib/strapi";

const ACTIVE_STATUSES = new Set(["placed", "confirmed", "in-production", "shipped"]);

// TODO: remove these dummy fallbacks once this page is gated behind real auth
// again — they only show up when there's no logged-in session, so the design
// can be reviewed while /my-account is public for testing.
const DUMMY_ACTIVE_ORDERS = 2;
const DUMMY_MEASUREMENTS_UPDATED = "12 Aug 2026";
const DUMMY_APPOINTMENT = { date: "18 Aug 2026", time: "11:00 AM" };

function formatDate(value?: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

function nextUpcoming(appointments: CustomerAppointment[]): CustomerAppointment | null {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return (
    appointments
      .filter((a) => a.status !== "cancelled" && new Date(a.preferredDate) >= today)
      .sort((a, b) => a.preferredDate.localeCompare(b.preferredDate))[0] ?? null
  );
}

export default function SummaryCards() {
  const { user, token } = useAuth();
  const [activeOrders, setActiveOrders] = useState<number | null>(null);
  const [measurementsUpdatedAt, setMeasurementsUpdatedAt] = useState<string>("");
  const [hasMeasurements, setHasMeasurements] = useState(false);
  const [nextAppointment, setNextAppointment] = useState<CustomerAppointment | null>(null);

  useEffect(() => {
    if (!user?.email) return;
    let active = true;
    getOrdersByEmail(user.email, token ?? undefined).then((orders) => {
      if (!active) return;
      setActiveOrders(orders.filter((o) => ACTIVE_STATUSES.has(o.orderStatus)).length);
    });
    getAppointmentsByEmail(user.email, token ?? undefined).then((appointments) => {
      if (active) setNextAppointment(nextUpcoming(appointments));
    });
    return () => {
      active = false;
    };
  }, [user, token]);

  useEffect(() => {
    if (!token) return;
    let active = true;
    getMe(token).then((me) => {
      if (!active) return;
      const values = me?.measurements as Record<string, string> | undefined;
      setHasMeasurements(Boolean(values && Object.keys(values).length > 0));
      const updatedAt = (me as unknown as { updatedAt?: string })?.updatedAt;
      if (updatedAt) setMeasurementsUpdatedAt(formatDate(updatedAt));
    });
    return () => {
      active = false;
    };
  }, [token]);

  const isGuest = !user?.email;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Card
        icon={<ShoppingBag size={24} strokeWidth={1.7} className="text-[#9B8538]" />}
        title="My Orders"
        value={
          isGuest
            ? `${DUMMY_ACTIVE_ORDERS} Active Orders`
            : activeOrders === null
              ? "…"
              : activeOrders > 0
                ? `${activeOrders} Active Order${activeOrders === 1 ? "" : "s"}`
                : "No Active Orders"
        }
        linkLabel="View Orders"
        linkHref="/my-account/orders"
      />

      <Card
        icon={<Ruler size={24} strokeWidth={1.7} className="text-[#9B8538]" />}
        title="My Measurement"
        subtitle={isGuest || hasMeasurements ? "Last update" : undefined}
        value={
          isGuest
            ? DUMMY_MEASUREMENTS_UPDATED
            : hasMeasurements
              ? measurementsUpdatedAt || "Saved"
              : "Not Added Yet"
        }
        linkLabel="View Measurement"
        linkHref="/my-account/profile#measurements"
      />

      <Card
        icon={<CalendarDays size={24} strokeWidth={1.7} className="text-[#9B8538]" />}
        title="Appointments"
        subtitle={isGuest || nextAppointment ? "Next Appointment" : undefined}
        value={
          isGuest
            ? `${DUMMY_APPOINTMENT.date}, ${DUMMY_APPOINTMENT.time}`
            : nextAppointment
              ? `${formatDate(nextAppointment.preferredDate)}, ${nextAppointment.preferredTime}`
              : "No Upcoming Appointments"
        }
        linkLabel="View Appointments"
        linkHref="/my-account#appointment"
      />
    </div>
  );
}

function Card({
  icon,
  title,
  subtitle,
  value,
  linkLabel,
  linkHref,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  value: string;
  linkLabel: string;
  linkHref: string;
}) {
  return (
    <div className="flex flex-col border border-[#E6E6E6] bg-white p-6">
      <div className="flex items-center gap-4">
        <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#F5F2E8]">
          {icon}
        </div>

        <div>
          <p className="font-roboto text-[16px] font-medium text-[#1E1E1E]">{title}</p>
          {subtitle && (
            <p className="font-roboto text-[13px] text-[#9B9B9B]">{subtitle}</p>
          )}
        </div>
      </div>

      <p className="mt-4 font-roboto text-[20px] font-semibold leading-snug text-[#1E1E1E]">
        {value}
      </p>

      <Link
        href={linkHref}
        className="mt-3 flex items-center gap-1 font-roboto text-[14px] font-medium text-[#9B8538] transition-colors hover:text-[#7C6B29]"
      >
        {linkLabel}
        <ArrowRight size={15} />
      </Link>
    </div>
  );
}
