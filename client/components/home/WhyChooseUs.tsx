'use client'

import Image from 'next/image'
import { cn } from '@/lib/utils'

interface Reason {
  title: string
  description: string
  image: string
}

const REASONS: Reason[] = [
  {
    title: 'Assured Quality',
    description:
      'Each garment is handcrafted with uncompromising attention to detail, combining premium materials, expert craftsmanship, and timeless tailoring techniques to ensure exceptional quality and lasting elegance.',
    image: '/images/home/why-choose-fabrics.png',
  },
  {
    title: 'Best Fabrics',
    description:
      "We handpick luxurious fabrics from the world's finest mills, offering superior comfort, rich textures, exceptional durability, and a sophisticated look tailored to your personal style.",
    image: '/images/home/why-choose-fabrics.png',
  },
  {
    title: 'Perfect Fit',
    description:
      'Every suit is individually tailored to your exact measurements, ensuring a flawless fit, unmatched comfort, and a refined silhouette that complements your body with confidence.',
    image: '/images/home/why-choose-fabrics.png',
  },
  {
    title: 'Experienced Tailors',
    description:
      'Our experienced master tailors bring decades of expertise, precision, and passion to every garment, crafting bespoke suits that reflect true luxury and exceptional craftsmanship.',
    image: '/images/home/why-choose-fabrics.png',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-24 container-site">
      {/* Full width background image */}
      <div
        className="absolute  inset-0 z-0"
        style={{
          backgroundImage: 'url("/images/home/why-choose-background.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      {/* Optional overlay for better readability */}
      <div className="absolute inset-0 z-1 " />
      
      <div className="container-site relative z-10">
        {/* Top Heading */}
        <div className="mb-12 text-center">
          <h2 className="font-bebas text-3xl text-white sm:text-3xl lg:text-4xl">
            Why Choose Us?
          </h2>
          <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-gold-bright" />
        </div>

        {/* Content Grid - 2 columns on medium screens, 1 on small */}
        <div className="grid gap-5 md:grid-cols-4">
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              className="group flex items-start gap-3 rounded-2xl  shadow-md  transition-all duration-300 hover:shadow-xl hover:backdrop-blur-none"
            >
              {/* Golden bordered image - left side */}
              <div className="flex-shrink-0">
                <div className="relative overflow-hidden  border-2 border-gold-bright ">
                  <div className="relative h-36 w-16 overflow-hidden rounded-md lg:h-45 lg:w-20">
                    <Image
                      src={reason.image}
                      alt={reason.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
              </div>
              
              {/* Title and Description - right side */}
              <div className="flex-1">
                <h3 className="font-babes text-base font-bold text-white lg:text-lg mb-3">
                  {reason.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-white/70 lg:text-sm ">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}