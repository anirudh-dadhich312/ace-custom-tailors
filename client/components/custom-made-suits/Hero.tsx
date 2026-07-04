import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/layout/page'

/**
 * Hero section for the Custom Made Suits page.
 *
 * The hero-banner.png already contains the full background and both suit
 * models, so we simply render it full-bleed and layer the centered content
 * on top. No additional background colour is needed.
 */
export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      aria-label="Custom Made Suits Hero"
    >
      {/* ── Full-bleed background image ───────────────────────────────────── */}
      <div className="relative w-full" style={{ aspectRatio: '16 / 5.5' }}>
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
          <div className="flex flex-col items-center text-center px-4">

            {/* Eyebrow – "EXPERIENCE" — gold variant #88793A */}
            <p
              style={{ color: '#88793A' }}
              className="
                font-bebas font-normal text-center text-gold-hero
                text-[32px] leading-[34px] tracking-normal
                sm:text-[48px] sm:leading-[52px]
                md:text-[64px] md:leading-[72px]
                lg:text-[80px] lg:leading-[85px]
              "
            >
              EXPERIENCE
            </p>

            {/* Primary heading – "BESPOKE ELEGANCE" — #191612 */}
            <h1
              style={{ color: '#191612' }}
              className="
                font-bebas font-normal text-center text-brand-secondary
                text-[32px] leading-[34px] tracking-normal
                sm:text-[48px] sm:leading-[52px]
                md:text-[64px] md:leading-[72px]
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
              style={{
                fontFamily: 'var(--font-roboto), system-ui, sans-serif',
                fontWeight: 500,
                fontSize: '20px',
                lineHeight: '30px',
                letterSpacing: '0%',
                textAlign: 'center',
                maxWidth: '407px',
                color: '#191612',
              }}
              className="mt-3 md:mt-4"
            >
              Tailor-Made Suits Crafted from the World&rsquo;s Finest Materials
            </p>

            {/* CTAs */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 md:mt-8 md:gap-4">
              <Link
                id="cta-book-consultation"
                href="/book-appointment"
                className="
                  rounded-btn bg-gold px-5 py-2.5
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
                  rounded-btn border border-ink bg-white/60 px-5 py-2.5 backdrop-blur-sm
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
