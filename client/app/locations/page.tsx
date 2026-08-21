import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import { STORE_LOCATIONS } from "@/lib/constants";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

export const metadata: Metadata = {
  title: { absolute: "Store Location and Hours Louisville | Ace Custom Tailors" },
  description:
    "Ace Custom Tailors is located at 3042 Bardstown Rd in Louisville KY. Store hours, directions, parking and phone details are listed here for walk in visits.",
  alternates: {
    canonical: "https://ace-custom-tailors.vercel.app/locations",
  },
  openGraph: {
    title: "Store Location and Hours Louisville | Ace Custom Tailors",
    description:
      "Ace Custom Tailors is located at 3042 Bardstown Rd in Louisville KY. Store hours, directions, parking and phone details are listed here for walk in visits.",
    url: "https://ace-custom-tailors.vercel.app/locations",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

export default function LocationsPage() {
  return (
    <main className="bg-[#F9F9F9] py-12 lg:py-16">
      <SchemaMarkup type="localBusiness" />

      <div className="container-site">
        {/* Heading */}
        <div className="text-center">
          <p className="font-roboto text-sm font-semibold uppercase tracking-widest text-[#9B8538]">
            Visit Us
          </p>
          <h1 className="mt-2 font-bebas text-4xl uppercase leading-none text-[#1A1A1A] sm:text-5xl">
            Our Store Locations
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-roboto text-[15px] leading-7 text-[#6B6B6B]">
            Stop by for a personal fitting and consultation with our master
            tailors, or book an appointment ahead of your visit.
          </p>
        </div>

        {/* Locations */}
        <div className="mt-12 space-y-12">
          {STORE_LOCATIONS.map((loc) => {
            const telHref = `tel:${loc.phone.replace(/[^\d+]/g, "")}`;
            const fullAddress = `${loc.address}, ${loc.city}, ${loc.state} ${loc.postalCode}`;
            return (
              <section
                key={loc.id}
                className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm"
              >
                <div className="grid lg:grid-cols-2">
                  {/* Details */}
                  <div className="p-8 lg:p-10">
                    <h2 className="font-display text-2xl font-bold text-[#1A1A1A]">
                      {loc.name}
                    </h2>

                    <ul className="mt-6 space-y-5 text-[15px] text-[#444]">
                      <li className="flex items-start gap-3">
                        <MapPin
                          size={20}
                          className="mt-0.5 shrink-0 text-[#9B8538]"
                        />
                        <span>{fullAddress}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Phone
                          size={20}
                          className="mt-0.5 shrink-0 text-[#9B8538]"
                        />
                        <a
                          href={telHref}
                          className="hover:text-[#9B8538]"
                        >
                          {loc.phone}
                        </a>
                      </li>
                      <li className="flex items-start gap-3">
                        <Mail
                          size={20}
                          className="mt-0.5 shrink-0 text-[#9B8538]"
                        />
                        <a
                          href={`mailto:${loc.email}`}
                          className="break-all hover:text-[#9B8538]"
                        >
                          {loc.email}
                        </a>
                      </li>
                      <li className="flex items-start gap-3">
                        <Clock
                          size={20}
                          className="mt-0.5 shrink-0 text-[#9B8538]"
                        />
                        <div className="space-y-1">
                          {loc.hours.map((h) => (
                            <div
                              key={h.day}
                              className="flex flex-col sm:flex-row sm:gap-3"
                            >
                              <span className="font-medium text-[#1A1A1A]">
                                {h.day}
                              </span>
                              <span className="text-[#6B6B6B]">{h.time}</span>
                            </div>
                          ))}
                        </div>
                      </li>
                    </ul>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href={loc.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-[#9B8538] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#85722d]"
                      >
                        <Navigation size={16} />
                        Get Directions
                      </a>
                      <a
                        href={telHref}
                        className="inline-flex items-center gap-2 rounded-md border border-[#1A1A1A] px-5 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#1A1A1A] hover:text-white"
                      >
                        <Phone size={16} />
                        Call Store
                      </a>
                      <Link
                        href="/book-appointment"
                        className="inline-flex items-center gap-2 rounded-md border border-neutral-300 px-5 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:border-[#9B8538] hover:text-[#9B8538]"
                      >
                        Book Appointment
                      </Link>
                    </div>
                  </div>

                  {/* Map */}
                  <div className="min-h-[320px] w-full lg:min-h-full">
                    <iframe
                      src={loc.mapEmbedUrl}
                      title={`Map to ${loc.name}`}
                      className="h-full min-h-[320px] w-full"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
