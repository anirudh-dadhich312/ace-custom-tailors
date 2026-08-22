'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { getFaqs } from '@/lib/strapi'

interface Faq {
  q: string
  a: string
}

interface FaqAccordionProps {
  faqs?: Faq[];
}

const FAQS: Faq[] = [
  {
    q: 'What services does Ace Custom Tailors offer in Louisville, KY?',
    a: "Ace Custom Tailors offers custom-made suits, made-to-measure suits, women's custom suits and alterations, wedding suits, tuxedo rentals, and full alteration services from our Bardstown Road studio.",
  },
  {
    q: 'Where is Ace Custom Tailors located?',
    a: "We're at 3042 Bardstown Rd, Louisville, KY 40205, open Monday–Friday 10am–6pm and Saturday 10am–4pm.",
  },
  {
    q: 'Do I need an appointment to visit the store?',
    a: 'No appointment is needed for consultations, walk in anytime during business hours to browse fabrics or discuss a fitting.',
  },
  {
    q: 'How long has Ace Custom Tailors been in business?',
    a: "We've been crafting bespoke suits and handling alterations in Louisville for over 25 years.",
  },
  {
    q: 'Can I get a quick price estimate before booking?',
    a: 'Yes, use our online Build Your Suit tool for an instant estimate, or call 502-432-4366 to speak with our team directly.',
  },
]

export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openLeft, setOpenLeft] = useState<number | null>(0)
  const [openRight, setOpenRight] = useState<number | null>(0)

  // When a page doesn't pass its own FAQs, pull the global CMS FAQ list
  // (falls back to the built-in defaults if the CMS is empty/unreachable).
  const [cmsFaqs, setCmsFaqs] = useState<Faq[] | null>(null)
  useEffect(() => {
    if (faqs) return
    getFaqs().then((rows) => {
      if (rows && rows.length) setCmsFaqs(rows)
    })
  }, [faqs])

  const activeFaqs = faqs ?? cmsFaqs ?? FAQS

  const leftFaqs = activeFaqs.slice(0, 3)
  const rightFaqs = activeFaqs.slice(3)

  const RotatedSquare = ({ className }: { className?: string }) => (
    <div className={cn("bg-white px-4", className)}>
      <div className="flex h-5 w-5 items-center justify-center rotate-45 border-2 border-gold-bright bg-gold-bright/10">
        <div className="h-2 w-2 bg-gold-bright" />
      </div>
    </div>
  )

  return (
    <section className="py-16 lg:py-12">
      <div className="container-site">
        {/* Main Container with Border */}
        <div className="relative p-8 lg:p-12">
          {/* Rotated Square Boxes on Top and Bottom Border */}

          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            {/* Left Column - Heading */}
            <div className="flex flex-col justify-center">
              <p className="text-xl font-medium uppercase tracking-[0.25em] text-gold-bright">
                FAQ
              </p>
              <h2 className="mt-2 font-babes text-3xl font-bold text-ink sm:text-4xl">
                FREQUENTLY ASKED QUESTIONS
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/60">
                Find Answer To The Most Common Questions About Our Services
                <br />
                Appointment And Custom Tailoring Process.
              </p>
            </div>

            {/* Right Column - FAQ with Middle Border */}
            <div className="relative">
              <div className="md:flex md:flex-row gap-6 lg:gap-12 grid grid-cols-1">
                {/* Left FAQ Column */}
                <div className="divide-y divide-black/10 pr-0 lg:pr-6">
                  {leftFaqs.map((faq, i) => {
                    const isOpen = openLeft === i
                    return (
                      <div key={`left-${i}`} className="py-1">
                        <button
                          onClick={() => setOpenLeft(isOpen ? null : i)}
                          className="flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:text-gold"
                          aria-expanded={isOpen}
                        >
                          <span className="flex items-center gap-2 text-sm font-medium text-ink lg:text-base">
                            {faq.q}
                          </span>
                          <span
                            className={cn(
                              'shrink-0 text-gold transition-transform duration-300',
                              isOpen && 'rotate-180'
                            )}
                          >
                            <svg
                              className="h-5 w-5"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                              />
                            </svg>
                          </span>
                        </button>
                        <div
                          className={cn(
                            'grid transition-all duration-300',
                            isOpen
                              ? 'grid-rows-[1fr] pb-3 opacity-100'
                              : 'grid-rows-[0fr] opacity-0'
                          )}
                        >
                          <div className="overflow-hidden text-sm leading-relaxed text-ink/70">
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Middle Border with Rotated Square Box */}
                <div className="relative hidden lg:block">
                  {/* Vertical Border Line */}
                  <div className="absolute left-1/2 top-0 h-full -translate-x-1/2 border-l-2 border-gold-bright/30" />
                  
                  {/* Rotated Square Box in Center of Border */}
                  <RotatedSquare className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>

                {/* Right FAQ Column */}
                <div className="divide-y divide-black/10 pl-0 lg:pl-6">
                  {rightFaqs.map((faq, i) => {
                    const isOpen = openRight === i
                    return (
                      <div key={`right-${i}`} className="py-1">
                        <button
                          onClick={() => setOpenRight(isOpen ? null : i)}
                          className="flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:text-gold"
                          aria-expanded={isOpen}
                        >
                          <span className="flex items-center gap-2 text-sm font-medium text-ink lg:text-base">
                            {faq.q}
                          </span>
                          <span
                            className={cn(
                              'shrink-0 text-gold transition-transform duration-300',
                              isOpen && 'rotate-180'
                            )}
                          >
                            <svg
                              className="h-5 w-5"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                              />
                            </svg>
                          </span>
                        </button>
                        <div
                          className={cn(
                            'grid transition-all duration-300',
                            isOpen
                              ? 'grid-rows-[1fr] pb-3 opacity-100'
                              : 'grid-rows-[0fr] opacity-0'
                          )}
                        >
                          <div className="overflow-hidden text-sm leading-relaxed text-ink/70">
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}