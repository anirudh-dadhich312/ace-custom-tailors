'use client'

import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface Tile {
  eyebrow: string
  title: string
  cta: string
  href: string
  image: string
  className: string
  size?: 'large' | 'medium' | 'small'
}

// Figma "E-Commerce Categories" mosaic with proper collage layout
const TILES: Tile[] = [
  {
    eyebrow: "Men's Fashion",
    title: 'Customize Your Suit With Us',
    cta: 'CUSTOMIZE NOW',
    href: '/build-your-suit',
    image: '/images/home/home-Collections-3.gif',
    className: 'lg:col-span-2 lg:row-span-2',
    size: 'large',
  },
  {
    eyebrow: 'DISCOVER YOUR',
    title: 'Customize Your Suit',
    cta: 'SHOP NOW',
    href: '/shop',
    image: '/images/home/home-Collections-4.gif',
    className: 'lg:row-span-2',
    size: 'large',
  },
  {
    eyebrow: 'Complete Your Look',
    title: 'Stunning Accessories',
    cta: 'SHOP NOW',
    href: '/custom-made-suits',
    image: '/images/home/home-Collections-5.gif',
    className: '',
    size: 'small',
  },
  {
    eyebrow: 'Find Your',
    title: 'Perfect Custom Suit',
    cta: 'SHOP NOW',
    href: '/women/custom-suits',
    image: '/images/home/home-Collections-1.png',
    className: '',
    size: 'small',
  },
  {
    eyebrow: 'Find Your',
    title: 'Perfect Custom Suit',
    cta: 'SHOP NOW',
    href: '/made-to-measure',
    image: '/images/home/home-Collections-6.png',
    className: 'lg:col-span-2',
    size: 'medium',
  },
  {
    eyebrow: 'Find Your',
    title: 'Perfect Custom Suit',
    cta: 'SHOP NOW',
    href: '/made-to-measure',
    image: '/images/home/home-Collections-2.gif',
    className: 'lg:col-span-2',
    size: 'medium',
  },
]

export default function CategoryMosaic() {
  return (
    <section className="bg-white py-16 lg:py-12">
      <div className="container-site">
        {/* Section Header */}
        <div className="mb-8 text-center">
          {/* <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-bright">
            E-Commerce Categories
          </p> */}
          <h2 className="mt-1 font-babes text-3xl font-bold text-ink sm:text-3xl lg:text-4xl ">
            E-Commerce Categories
          </h2>
        </div>

        {/* Card Collage Grid */}
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:grid-rows-2 lg:gap-2">
          {TILES.map((tile, i) => {
            // Determine height based on size
            let heightClass = 'h-64 lg:h-auto'
            if (tile.size === 'large') {
              heightClass = 'h-80 lg:h-full'
            } else if (tile.size === 'medium') {
              heightClass = 'h-64 lg:h-[440px]'
            } else {
              heightClass = 'h-48 lg:h-[220px]'
            }

            return (
              <Link
                key={i}
                href={tile.href}
                className={cn(
                  'group relative overflow-hidden  shadow-md transition-all duration-500 hover:shadow-2xl',
                  tile.className,
                  heightClass
                )}
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-top transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${tile.image})` }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 lg:p-6">
                  {/* Category Label */}
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-gold-bright">
                    {tile.eyebrow}
                  </p>
                  
                  {/* Title */}
                  <h3 className="mt-1 font-babes text-lg font-bold leading-tight text-white lg:text-xl">
                    {tile.title}
                  </h3>
                  
                  {/* CTA Button */}
                  <span className="mt-3 inline-flex w-fit rounded-md bg-gold px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-gold-dark lg:px-5 lg:py-2">
                    {tile.cta}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}