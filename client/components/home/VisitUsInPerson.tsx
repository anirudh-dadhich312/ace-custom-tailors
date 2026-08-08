import Image from "next/image";
import { MapPin, Clock3, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function VisitUsInPerson() {
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-[42%_58%]">
          <div className="flex flex-col justify-center rounded-t-2xl bg-white px-6 py-10 sm:px-10 lg:rounded-l-2xl lg:rounded-tr-none lg:px-4 lg:py-0 lg:pr-12">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-gold-bright">
              A Real Local Store
            </span>

            <h2 className="mt-3 font-bebas text-4xl leading-[1.05] tracking-wide text-ink sm:text-5xl lg:text-[44px]">
              Come See Us In Person
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70 sm:text-base">
              We&apos;re a genuine neighborhood tailoring shop — walk in for a
              fitting, browse fabrics in person, or just say hello. No
              appointment needed for consultations.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-ink/70" />
                <span className="text-sm text-ink/80 sm:text-base">
                  {BUSINESS_INFO.address}
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Clock3 className="mt-1 h-5 w-5 shrink-0 text-ink/70" />

                <div className="flex flex-col gap-1">
                  <span className="text-sm text-ink/80 sm:text-base">
                     Mon–Fri, 10am–6pm
                  </span>

                  <span className="text-sm text-ink/80 sm:text-base">
                     Sat, 10am–4pm
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="tel:+15024324366"
                className="inline-flex items-center gap-2 rounded-btn bg-gold px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-dark text-nowrap"
              >
                <Phone className="h-4 w-4" />
                Call Us Now — 502-432-4366
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=3042+Bardstown+Rd,+Louisville,+KY+40205"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-btn border border-ink/15 bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-cream"
              >
                <MapPin className="h-4 w-4" />
                Get Directions
              </a>
            </div>
          </div>

          <div className="relative min-h-[280px] w-full overflow-hidden  sm:min-h-[360px] lg:min-h-[460px]  lg:rounded-bl-none">
            <Image
              src="/images/hero/visitus.png"
              alt="Ace Custom Tailors storefront"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
