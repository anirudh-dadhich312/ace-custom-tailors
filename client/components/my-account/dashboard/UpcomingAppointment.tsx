"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import {
  getAppointmentsByEmail,
  getContactInfo,
  type CustomerAppointment,
  type ContactInfo,
} from "@/lib/strapi";
import { SERVICE_TYPES, BUSINESS_INFO } from "@/lib/constants";
import Modal from "@/components/ui/Modal";

// TODO: replace with a real "all appointments" list once that endpoint/page exists.
const DUMMY_ALL_APPOINTMENTS: CustomerAppointment[] = [
  {
    id: -1,
    serviceType: "measurement",
    preferredDate: "2026-08-18",
    preferredTime: "11:00 AM",
    status: "confirmed",
  },
  {
    id: -2,
    serviceType: "fitting",
    preferredDate: "2026-07-30",
    preferredTime: "3:30 PM",
    status: "completed",
  },
  {
    id: -3,
    serviceType: "consultation",
    preferredDate: "2026-07-05",
    preferredTime: "10:00 AM",
    status: "completed",
  },
  {
    id: -4,
    serviceType: "measurement",
    preferredDate: "2026-06-20",
    preferredTime: "2:00 PM",
    status: "cancelled",
  },
];

const APPOINTMENT_STATUS_STYLES: Record<string, string> = {
  confirmed: "bg-[#EAF3FB] text-[#2F6FB0]",
  completed: "bg-[#EAF7EE] text-[#2E8B57]",
  cancelled: "bg-red-50 text-red-600",
};

function serviceLabel(serviceType: string) {
  return SERVICE_TYPES.find((s) => s.id === serviceType)?.label || "Consultation";
}

function formatDate(value?: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

// TODO: remove once this page is gated behind real auth again — only shown
// when there's no logged-in session, so the design can be reviewed while
// /my-account is public for testing.
const DUMMY_APPOINTMENT: CustomerAppointment = {
  id: -1,
  serviceType: "measurement",
  preferredDate: "2026-08-18",
  preferredTime: "11:00 AM",
  status: "confirmed",
};

function nextUpcoming(appointments: CustomerAppointment[]): CustomerAppointment | null {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return (
    appointments
      .filter((a) => a.status !== "cancelled" && new Date(a.preferredDate) >= today)
      .sort((a, b) => a.preferredDate.localeCompare(b.preferredDate))[0] ?? null
  );
}

export default function UpcomingAppointment() {
  const { user, token } = useAuth();
  const [appointment, setAppointment] = useState<CustomerAppointment | null | undefined>(
    undefined,
  );
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [isAllOpen, setIsAllOpen] = useState(false);

  useEffect(() => {
    if (!user?.email) {
      setAppointment(DUMMY_APPOINTMENT);
      return;
    }
    let active = true;
    getAppointmentsByEmail(user.email, token ?? undefined).then((rows) => {
      if (active) setAppointment(nextUpcoming(rows));
    });
    return () => {
      active = false;
    };
  }, [user, token]);

  useEffect(() => {
    getContactInfo().then(setContact);
  }, []);

  const address =
    [contact?.addressLine, contact?.city, contact?.state, contact?.postalCode]
      .filter(Boolean)
      .join(", ") || BUSINESS_INFO.address;
  const storeName = contact?.businessName || BUSINESS_INFO.name;

  return (
    <div id="appointment" className="flex-1 scroll-mt-28 border border-[#E6E6E6] bg-white p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-roboto text-[20px] font-medium text-[#1E1E1E]">
          Upcoming Appointment
        </h2>

        <button
          type="button"
          onClick={() => setIsAllOpen(true)}
          className="font-roboto text-[13px] font-medium text-[#9B8538] hover:text-[#7C6B29]"
        >
          View All Appointments →
        </button>
      </div>

      {appointment === undefined ? (
        <p className="mt-6 text-sm text-neutral-500">Loading…</p>
      ) : appointment === null ? (
        <div className="mt-4 flex flex-col items-center rounded-lg border border-dashed border-neutral-300 bg-[#FAFAFA] px-6 py-10 text-center">
          <p className="text-sm text-neutral-500">You have no upcoming appointments.</p>
        </div>
      ) : (
        <div className="mt-4 bg-[#F4F1E8] p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
              <CalendarDays size={18} className="text-[#9B8538]" />
            </div>

            <div>
              <p className="font-roboto text-[16px] font-medium text-[#1E1E1E]">
                {appointment.id === DUMMY_APPOINTMENT.id
                  ? "Made-to-Measure Consultation"
                  : serviceLabel(appointment.serviceType)}
              </p>
              <p className="mt-1 text-[13px] text-[#6F6F6F]">
                {formatDate(appointment.preferredDate)} &bull; {appointment.preferredTime}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
              <MapPin size={18} className="text-[#9B8538]" />
            </div>
            <div>
              <p className="text-[14px] font-medium text-[#1E1E1E]">{storeName}</p>
              <p className="text-[13px] text-[#6F6F6F]">{address}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setIsAllOpen(true)}
          className="inline-flex items-center gap-2 border border-[#9B8538] px-5 py-2.5 text-[13px] font-medium text-[#9B8538] transition hover:bg-[#9B8538] hover:text-white"
        >
          View All Appointments
          <ArrowRight size={14} />
        </button>

        <Link
          href="/book-appointment"
          className="inline-flex items-center gap-2 bg-[#7C6B29] px-5 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#665824]"
        >
          Book New Appointment
          <ArrowRight size={14} />
        </Link>
      </div>

      <Modal open={isAllOpen} onClose={() => setIsAllOpen(false)} title="All Appointments">
        <div className="space-y-3">
          {DUMMY_ALL_APPOINTMENTS.map((a) => (
            <div
              key={a.id}
              className="flex items-start gap-3 border border-[#E6E6E6] bg-[#FAFAFA] p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
                <CalendarDays size={18} className="text-[#9B8538]" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-roboto text-[15px] font-medium text-[#1E1E1E]">
                    {serviceLabel(a.serviceType)}
                  </p>
                  <span
                    className={`inline-block shrink-0 rounded-full px-3 py-1 text-xs font-medium capitalize ${
                      APPOINTMENT_STATUS_STYLES[a.status] ?? "bg-neutral-100 text-neutral-600"
                    }`}
                  >
                    {a.status}
                  </span>
                </div>
                <p className="mt-1 text-[13px] text-[#6F6F6F]">
                  {formatDate(a.preferredDate)} &bull; {a.preferredTime}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
