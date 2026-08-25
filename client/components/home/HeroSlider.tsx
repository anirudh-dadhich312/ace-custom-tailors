import Image from 'next/image'
import Link from 'next/link'

const HERO_IMAGE = '/images/hero/hero-banner.png'

const EYEBROW = 'Bespoke Tailoring • Men • Women • Accessories'
const TITLE_LINE_1 = 'Crafted for Every'
const TITLE_LINE_2 = 'Story'
const SUBTITLE =
  "From Men's And Women's Suiting To Fine Accessories — Handcrafted Locally, Fitted To You."

const PRIMARY_CTA = { label: 'Shop Now', href: '/shop' }
const SECONDARY_CTA = { label: 'Book Appointment', href: '/book-appointment' }

export default function HeroSlider() {
  return (
    <section className="relative overflow-hidden bg-cream mb-16" aria-label="Hero">
      <div className="relative min-h-[420px] md:min-h-[560px] ">
        <Image
          src={HERO_IMAGE}
          alt="Ace Custom Tailors — bespoke tailoring for men, women and accessories"
          fill
          priority
          className="object-cover  object-top"
          sizes="100vw"
        />

        <div className="container-site relative flex min-h-[420px] flex-col items-center justify-center py-12 text-center md:min-h-[560px]">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-ink sm:text-sm">
            {EYEBROW}
          </p>
          <h1 className="font-bebas text-4xl leading-tight text-ink sm:text-6xl lg:text-7xl">
            {TITLE_LINE_1}
            <br />
            {TITLE_LINE_2}
          </h1>
          <p className="mt-5 max-w-xl text-base text-ink/70 sm:text-lg">{SUBTITLE}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={PRIMARY_CTA.href}
              className="rounded-btn bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink/85"
            >
              {PRIMARY_CTA.label}
            </Link>
            <Link
              href={SECONDARY_CTA.href}
              className="rounded-btn border border-ink bg-white/70 px-6 py-3 text-sm font-semibold text-ink backdrop-blur-sm transition-colors hover:bg-ink hover:text-white"
            >
              {SECONDARY_CTA.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
