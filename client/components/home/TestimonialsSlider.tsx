'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Testimonial } from '@/lib/types'
import { StarIcon } from '@/components/ui/icons'
import { cn } from '@/lib/utils'

interface TestimonialsSliderProps {
  testimonials?: Testimonial[]
}

// Fallback testimonials mirror the Figma homepage content.
const FALLBACK: Testimonial[] = [
  {
    id: -1,
    attributes: {
      customerName: 'Taylor S.',
      location: 'Louisville, KY',
      rating: 5,
      reviewText:
        'They did a beautiful job on my jumpsuit. It was too long in the legs and the waist; they fixed that and they helped me keep it from gaping open as well with a hook and eye in the front. It took about a week and cost $80.',
      displayOrder: 1,
      source: 'Google',
    },
  },
  {
    id: -2,
    attributes: {
      customerName: 'Danny B.',
      location: 'Louisville, KY',
      rating: 5,
      reviewText:
        "I've been using Ace for 25 years! He's always pleasant, efficient and most importantly does a great job. I needed a quick turn for my son's High School baseball pants before his season started, and to save me.",
      displayOrder: 2,
      source: 'Google',
    },
  },
  {
    id: -3,
    attributes: {
      customerName: 'Sidney J.',
      location: 'Louisville, KY',
      rating: 5,
      reviewText:
        'This place is awesome! The place is quaint and hospitable. Also, it has been in business for over 25 years! The quality of work was amazing (more than I expected to say the least)! I highly recommend this place!',
      displayOrder: 3,
      source: 'Google',
    },
  },
  {
    id: -4,
    attributes: {
      customerName: 'Keith L.',
      location: 'Louisville, KY',
      rating: 5,
      reviewText:
        'First suit I have made for me and I am very satisfied. Harry made the process easy and understandable. Quite fair pricing as I can tell, but keep in mind the quality of material dictates the price.',
      displayOrder: 4,
      source: 'Google',
    },
  },
]

const AUTOPLAY_MS = 5000

export default function TestimonialsSlider({
  testimonials,
}: TestimonialsSliderProps) {
  const items = testimonials && testimonials.length ? testimonials : FALLBACK
  const [start, setStart] = useState(0)
  const [perView, setPerView] = useState(1)

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setPerView(3)
      else if (window.innerWidth >= 640) setPerView(2)
      else setPerView(1)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxStart = Math.max(0, items.length - perView)

  const next = useCallback(() => {
    setStart((s) => (s >= maxStart ? 0 : s + 1))
  }, [maxStart])

  const prev = useCallback(() => {
    setStart((s) => (s <= 0 ? maxStart : s - 1))
  }, [maxStart])

  useEffect(() => {
    const t = setInterval(next, AUTOPLAY_MS)
    return () => clearInterval(t)
  }, [next])

  const visible = items.slice(start, start + perView)

  return (
    <section className="bg-cream py-16 lg:py-20">
      <div className="container-site">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-gold-bright">
            Testimonials
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
            Our Happy Customers&rsquo; Lovable Words
          </h2>
        </div>

        <div className="relative">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((t) => (
              <article
                key={t.id}
                className="flex flex-col rounded-lg bg-white p-6 shadow-sm"
              >
                <div className="mb-3 flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon
                      key={i}
                      className={cn(
                        'h-4 w-4',
                        i < t.attributes.rating
                          ? 'text-gold'
                          : 'text-black/15'
                      )}
                    />
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-ink/70">
                  &ldquo;{t.attributes.reviewText}&rdquo;
                </p>
                <div className="mt-4 border-t border-black/5 pt-4">
                  <p className="font-display font-semibold text-ink">
                    {t.attributes.customerName}
                  </p>
                  <p className="text-xs text-ink/50">
                    {t.attributes.location}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {items.length > perView && (
            <div className="mt-8 flex justify-center gap-3">
              <button
                onClick={prev}
                aria-label="Previous testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-gold hover:text-gold"
              >
                &larr;
              </button>
              <button
                onClick={next}
                aria-label="Next testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-gold hover:text-gold"
              >
                &rarr;
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
