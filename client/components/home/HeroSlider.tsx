'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface Slide {
  eyebrow?: string
  titleStart: string
  titleAccent: string
  subtitle: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
  image: string
}

// Slide 1 mirrors the Figma hero exactly; slides 2-3 cover the spec's
// Wedding + Women hero variants in the same visual language.
const SLIDES: Slide[] = [
  {
    titleStart: 'Bespoke Suits Crafted for Every',
    titleAccent: 'Occasion',
    subtitle:
      'Experience the perfect blend of luxury fabrics, expert craftsmanship and a flawless fit.',
    primary: { label: 'Book Consultation', href: '/book-appointment' },
    secondary: { label: 'Explore Collections', href: '/shop' },
    image: '/images/hero/hero-suit.png',
  },
  {
    eyebrow: 'The Finest Made to Measure',
    titleStart: 'Wedding Day',
    titleAccent: 'Suits',
    subtitle:
      'Make your big day even more memorable with a suit as perfect as the moment.',
    primary: { label: 'Explore Wedding Suits', href: '/wedding-suits' },
    secondary: { label: 'Wedding Packages', href: '/wedding-packages' },
    image: '/images/home/wedding-banner.png',
  },
  {
    eyebrow: 'Tailored for Her',
    titleStart: "Women's Custom",
    titleAccent: 'Suits',
    subtitle:
      'Sharp, modern tailoring designed to fit and flatter — made to your measurements.',
    primary: { label: "Shop Women's", href: '/women/custom-suits' },
    secondary: { label: 'Alterations', href: '/women/alterations' },
    image: '/images/home/mosaic-women.png',
  },
]

const AUTOPLAY_MS = 6000

interface HeroSliderProps {
  slides?: Slide[]
}

export default function HeroSlider({ slides }: HeroSliderProps) {
  const SLIDE_DATA = slides && slides.length > 0 ? slides : SLIDES
  const [current, setCurrent] = useState(0)

  const go = useCallback(
    (i: number) => {
      setCurrent((i + SLIDE_DATA.length) % SLIDE_DATA.length)
    },
    [SLIDE_DATA.length],
  )

  useEffect(() => {
    const t = setInterval(() => go(current + 1), AUTOPLAY_MS)
    return () => clearInterval(t)
  }, [current, go])

  return (
    <section className="relative overflow-hidden bg-cream mb-16" aria-label="Hero">
      {SLIDE_DATA.map((slide, i) => (
        <div
          key={i}
          className={cn(
            'transition-opacity duration-700',
            i === current
              ? 'relative opacity-100'
              : 'pointer-events-none absolute inset-0 opacity-0'
          )}
          aria-hidden={i !== current}
        >
          {/* Full-bleed background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
            role="img"
            aria-label={`${slide.titleStart} ${slide.titleAccent}`}
          />
          {/* Cream gradient on the left so the text reads (matches Figma) */}
          <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/85 to-transparent md:via-cream/70 md:to-cream/0" />

          <div className={cn(
            "container-site relative flex min-h-[440px] items-center md:min-h-[520px]",
            i === 1 ? "justify-end" : ""
          )}>
            <div className={cn(
              "max-w-xl py-12",
              i === 1 ? "text-left" : ""
            )}>
              {slide.eyebrow && (
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gold-bright">
                  {slide.eyebrow}
                </p>
              )}
              <h1 className="font-bebas text-4xl  leading-tight text-ink sm:text-5xl lg:text-6xl">
                {slide.titleStart}{' '}
                <span className="text-gold-bright">{slide.titleAccent}</span>
              </h1>
              <p className="mt-5 max-w-md text-base text-ink/70 sm:text-lg">
                {slide.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={slide.primary.href}
                  className="rounded-btn bg-gold px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-dark"
                >
                  {slide.primary.label}
                </Link>
                {slide.secondary && (
                  <Link
                    href={slide.secondary.href}
                    className="rounded-btn border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                  >
                    {slide.secondary.label}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {SLIDE_DATA.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current}
            className={cn(
              'h-2 rounded-full transition-all',
              i === current ? 'w-6 bg-gold' : 'w-2 bg-ink/30 hover:bg-ink/50'
            )}
          />
        ))}
      </div>
    </section>
  )
}