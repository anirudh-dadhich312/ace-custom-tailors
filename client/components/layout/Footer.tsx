import Link from 'next/link'
import { QUICK_LINKS, SERVICE_LINKS } from '@/lib/navigation'
import { BUSINESS_INFO } from '@/lib/constants'
import {
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  ClockIcon,
} from '@/components/ui/icons'

const TRUST = [
  { title: 'Free Shipping', sub: 'On US orders over $200' },
  { title: '30 Days Return', sub: 'Easy exchanges' },
  { title: 'Secure Payment', sub: '100% protected' },
  { title: '24/7 Support', sub: "We're here to help" },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-slate-300">
      {/* Trust badges strip */}
      {/* <div className="border-b border-slate-800">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4 lg:px-8">
          {TRUST.map((t) => (
            <div key={t.title} className="text-center md:text-left">
              <p className="text-sm font-semibold uppercase tracking-wide text-gold-bright">
                {t.title}
              </p>
              <p className="mt-1 text-xs text-slate-400">{t.sub}</p>
            </div>
          ))}
        </div>
      </div> */}

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div>
          <Link href="/" className="flex flex-col leading-tight">
            <span className="font-display text-2xl font-bold text-white">
              Ace Custom Tailors
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-bright">
              Louisville, KY
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {BUSINESS_INFO.tagline}
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-slate-400 transition-colors hover:text-gold-bright"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
            Services
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICE_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-slate-400 transition-colors hover:text-gold-bright"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
            Visit Us
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
              <span>{BUSINESS_INFO.address}</span>
            </li>
            <li className="flex items-start gap-2">
              <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="hover:text-gold-bright"
              >
                {BUSINESS_INFO.email}
              </a>
            </li>
            {BUSINESS_INFO.phone && (
              <li className="flex items-start gap-2">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="hover:text-gold-bright"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </li>
            )}
            <li className="flex items-start gap-2">
              <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
              <span>{BUSINESS_INFO.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 sm:flex-row lg:px-8">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/about" className="hover:text-gold-bright">
              About
            </Link>
            <Link href="/contact" className="hover:text-gold-bright">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
