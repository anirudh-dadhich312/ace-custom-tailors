import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/layout/page'


export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      aria-label="Custom Made Suits Hero"
    >
      {/* ── Full-bleed background image ───────────────────────────────────── */}
      <div className="relative w-full" style={{ aspectRatio: '12 / 5.5' }}  >
        <Image
          src="/images/custom-made/hero/hero-banner.png"
          alt="Two elegantly dressed men in bespoke white suits – Ace Custom Tailors hero"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          quality={90}
        />

        {/* ── Centered overlay content ────────────────────────────────────── */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center text-center px-4 pt-5">

            {/* Eyebrow – "EXPERIENCE" — gold variant #88793A */}
            <p
              
              className="
                font-bebas font-normal text-center text-gold-hero
                leading-[34px] tracking-normal
                sm:text-sm 
                md:text-xl
                lg:text-[80px] lg:leading-[85px]
              "
            >
              EXPERIENCE
            </p>

            {/* Primary heading – "BESPOKE ELEGANCE" — #191612 */}
            <h1
              
              className="
                font-bebas font-normal text-center text-brand-secondary
                 tracking-normal
                sm:text-sm 
                md:text-xl
                lg:text-[80px] lg:leading-[85px] 
              "
            
            >
              BESPOKE ELEGANCE
            </h1>

            {/* ── Decorative divider — 190 px rule with centre diamond ─────── */}
            <div
              aria-hidden="true"
              className="mt-1 flex items-center justify-center gap-0"
              style={{ width: 190 }}
            >
              {/* Left arm */}
              <div
                style={{
                  flex: 1,
                  height: 0,
                  borderTop: '3px solid #87783A',
                }}
              />
              {/* Centre diamond */}
              <div
                style={{
                  width: 8,
                  height: 8,
                  border: '2px solid #87783A',
                  transform: 'rotate(45deg)',
                  flexShrink: 0,
                  margin: '0 4px',
                }}
              />
              {/* Right arm */}
              <div
                style={{
                  flex: 1,
                  height: 0,
                  borderTop: '3px solid #87783A',
                }}
              />
            </div>

            {/* Sub-heading / descriptor */}
            <p
            
              className="mt-3 md:mt-4 font-roboto text-sm lg:text-[20px] w-3/4"
            >
              Tailor-Made Suits Crafted from the World&rsquo;s Finest Materials
            </p>

            {/* CTAs */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 md:mt-8 md:gap-4 pb-4">
              <Link
                id="cta-book-consultation"
                href="/book-appointment"
                className="
                  rounded-btn bg-gold px-2 py-1
                  font-sans text-xs font-semibold text-white
                  transition-colors hover:bg-gold-dark
                  sm:px-6 sm:py-3 sm:text-sm
                "
              >
                Book Consultation
              </Link>

              <Link
                id="cta-explore-collections"
                href="/shop"
                className="
                  rounded-btn border border-ink bg-white/60 px-2 py-1 backdrop-blur-sm
                  font-sans text-xs font-semibold text-ink
                  transition-colors hover:bg-ink hover:text-white
                  sm:px-6 sm:py-3 sm:text-sm
                "
              >
                Explore Collections
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
