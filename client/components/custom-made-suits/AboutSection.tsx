'use client'

import Image from 'next/image'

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
    <section className="py-16 md:py-20 lg:py-24 bg-white" aria-label="About Our Suits">
      <div className="container-site">
        <div className="grid items-center gap-8 md:gap-12 lg:grid-cols-12">
          
          {/* Left Column: Featured Image */}
          <div className="lg:col-span-5 w-full">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg shadow-sm bg-cream">
              <Image
                src="/images/custom-made/discover-suit.png"
                alt="Man wearing a custom olive green suit – Ace Custom Tailors"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                className="object-cover object-center"
                quality={90}
              />
            </div>
          </div>

          {/* Right Column: Content & Statistics */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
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
            <div className="space-y-4 text-ink/75 font-sans text-sm sm:text-base leading-relaxed">
              <p>
                At Ace Custom Tailors, we believe that a suit is more than just clothing; 
                it is an extension of your personality, style, and confidence. Our custom-made 
                suits are meticulously crafted to your exact measurements, ensuring a flawless 
                fit that enhances your silhouette. We combine traditional tailoring techniques 
                with modern styling to create garments that are both timeless and unique.
              </p>
              <p>
                Our tailoring process is collaborative and personal. We work closely with you 
                to select the right fabric, color, and style, ensuring that every detail of 
                your suit is customized to your preference. From the lapel style to the button 
                selection, we pay close attention to every detail. Our goal is to create a 
                custom suit that you&rsquo;ll love to wear and that will be a staple in your 
                wardrobe for years to come. Book a consultation today to start crafting your 
                custom suit.
              </p>
            </div>

            {/* Statistics Row */}
            <div className="mt-8 lg:mt-10 pt-8 border-t border-sand/40 flex flex-wrap gap-x-12 gap-y-6">
              <StatCard number="10K+" label="Happy Customers" />
              <StatCard number="23K+" label="Product Delivered" />
            </div>

          </div>
          
        </div>
      </div>
    </section>
  )
}
