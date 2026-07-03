'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface Faq {
  q: string
  a: string
}

const FAQS: Faq[] = [
  {
    q: 'When should you make an appointment?',
    a: 'For custom suits and weddings we recommend booking 6–8 weeks before your event to allow time for fittings. Alterations can often be turned around in a few days — book anytime that suits you.',
  },
  {
    q: 'Do you do home and office visits?',
    a: 'Yes. For groups and corporate clients we offer on-site measurement and consultation across the Louisville area. Contact us to arrange a visit.',
  },
  {
    q: 'Where can I find the best custom made suits in Louisville, KY, USA?',
    a: 'Ace Custom Tailors has been crafting bespoke suits in Louisville for over 40 years, combining premium fabrics with master tailoring for a flawless, personalized fit.',
  },
  {
    q: 'Who is the top-rated suit tailor in Louisville, KY, USA?',
    a: 'Our experienced master tailors are consistently rated among the best in Louisville for quality, fit, and service — see our customer reviews above.',
  },
  {
    q: 'Where can I get affordable bespoke suits in Louisville, KY, USA?',
    a: 'We offer custom tailoring across a range of fabrics and price points. Use our suit builder for an instant estimate, or book a consultation for a personalized quote.',
  },
  {
    q: 'How long does a custom suit take?',
    a: 'A typical custom suit takes 3–4 weeks from measurement to final delivery, including a fitting session. Rush options may be available — just ask.',
  },
]

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-gold-bright">
            FAQ
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-sm text-ink/60">
            Find answers to the most common questions about our services,
            appointments, and custom tailoring process.
          </p>
        </div>

        <div className="divide-y divide-black/10 border-y border-black/10">
          {FAQS.map((faq, i) => {
            const isOpen = open === i
            return (
              <div key={i}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-ink">{faq.q}</span>
                  <span
                    className={cn(
                      'shrink-0 text-gold transition-transform',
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
                      ? 'grid-rows-[1fr] pb-4 opacity-100'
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
    </section>
  )
}
