import type { Metadata } from "next";
import AppointmentForm from "@/components/booking/AppointmentForm";
import { BUSINESS_INFO } from "@/lib/constants";
import { MapPinIcon, PhoneIcon, MailIcon, ClockIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Book an Appointment | Ace Custom Tailors Louisville KY",
  description:
    "Book a consultation, fitting, or alteration appointment with Ace Custom Tailors in Louisville, KY. Expert bespoke tailoring, made-to-measure suits, and wedding attire.",
  alternates: {
    canonical: "https://www.acecustomtailors.com/book-appointment",
  },
  openGraph: {
    title: "Book an Appointment | Ace Custom Tailors",
    description:
      "Schedule your consultation, fitting, or alteration with Ace Custom Tailors in Louisville, KY.",
    url: "https://www.acecustomtailors.com/book-appointment",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

export default function BookAppointmentPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream">
        <div className="container-site py-14 text-center lg:py-20">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-bright">
            Ace Custom Tailors
          </p>
          <h1 className="mt-2 font-bebas text-4xl font-bold text-ink sm:text-5xl">
            Book Your Appointment
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">
            Schedule a consultation, fitting, or alteration with our master
            tailors. We&rsquo;ll confirm your slot within 24 hours.
          </p>
        </div>
      </section>

      {/* Form + info */}
      <section className="bg-white py-14 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* Form */}
          <div>
            <AppointmentForm />
          </div>

          {/* Business info panel */}
          <aside className="h-fit rounded-lg border border-black/10 bg-cream/50 p-6 lg:p-8">
            <h2 className="font-display text-xl font-bold text-ink">
              Visit Our Studio
            </h2>
            <p className="mt-2 text-sm text-ink/60">
              Prefer to drop by? We&rsquo;d love to see you in person.
            </p>
            <ul className="mt-6 space-y-4 text-sm text-ink/70">
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-gold">
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-gold"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span>{BUSINESS_INFO.hours}</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
