'use client'

import Image from 'next/image'
import { Container, Section } from '@/components/layout/page'

interface StatProps {
  number: string
  label: string
}

function StatCard({ number, label }: StatProps) {
  return (
    <div className="flex flex-col">
      <span
        style={{ color: '#88793A' }}
        className="font-bebas font-normal text-4xl sm:text-5xl lg:text-6xl leading-none"
      >
        {number}
      </span>
      <span
        style={{ color: '#7D702B' }}
        className="mt-2 font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider opacity-85"
      >
        {label}
      </span>
    </div>
  )
}

export default function AboutSection() {
  return (
    <Section className="bg-white" aria-label="About Our Suits">
      <Container>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Featured Image */}
          <div className="lg:col-span-5 w-full">
            <div className="relative w-full max-w-col-media aspect-about-portrait overflow-hidden">
              <Image
                src="/images/custom-made/discover-suit.png"
                alt="Man wearing a custom olive green suit – Ace Custom Tailors"
                fill
                className="object-cover object-center"
                quality={90}
              />
            </div>
          </div>

          {/* Right Column: Content & Statistics */}
          <div className="lg:col-span-7 max-w-col-text">
            {/* Section Eyebrow */}
            <span
              style={{
                fontFamily: 'var(--font-roboto), system-ui, sans-serif',
                fontWeight: 500,
                fontSize: '20px',
                lineHeight: '30px',
                letterSpacing: '0px',
                color: '#867739',
              }}
              className="uppercase mb-3"
            >
              CUSTOM MADE SUITS
            </span>

            {/* Main Heading */}
            <h2
              style={{ color: '#191612' }}
              className="font-bebas font-normal text-4xl sm:text-5xl lg:text-[54px] lg:leading-[45px] tracking-[0%] mb-6 uppercase"
            >
              DISCOVER YOUR PERFECT FIT WITH OUR CUSTOM SUITS
            </h2>

            {/* Description Paragraphs */}
            <div className="space-y-4 text-[#787878] font-sans text-sm sm:text-base leading-relaxed">
              <p>
              As one of the best online custom tailors, we source our fabrics from the world's most renowned textile mills, ensuring that every piece is crafted using only the finest wool, cashmere, linen, cotton, silk, and premium blended fabrics. Each material is carefully selected for its superior texture, durability, breathability, and refined appearance, allowing you to enjoy unmatched comfort while maintaining a sophisticated look.
              </p>
              <p>
                Our tailoring process is centered around personalization. Every client has unique preferences, body measurements, and style requirements, which is why we never believe in one-size-fits-all clothing. Whether you prefer a classic fit, modern slim fit, or a completely bespoke design, every garment is custom-made to your exact specifications. From lapel styles and button selections to lining colors, stitching details, and personalized monograms, every element can be customized to create a truly one-of-a-kind masterpiece.Quality is at the heart of everything we do. Our skilled artisans pay close attention to every stitch, seam, and finishing detail to ensure each garment meets the highest standards of tailoring excellence.
              </p>
            </div>

            {/* Statistics Row */}
            <div className="mt-8 lg:mt-10 pt-8 border-t border-sand/40 flex flex-wrap gap-x-12 gap-y-6">
              <StatCard number="10K+" label="Happy Customers" />
              <StatCard number="23K+" label="Product Delivered" />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
