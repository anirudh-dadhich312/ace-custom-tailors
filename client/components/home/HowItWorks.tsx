'use client'

import Image from 'next/image'
import { cn } from '@/lib/utils'

interface Step {
  num: string
  title: string
  description: string
  image: string
}

const STEPS: Step[] = [
  {
    num: '01',
    title: 'Consultation & Measurement',
    description:
      'Choose your service and get professionally measured in-store or submit measurements online.',
    image: '/images/home/how-it-works-consultation.png',
  },
  {
    num: '02',
    title: 'Fabric & Design Selection',
    description:
      'Select from high-quality fabrics, styles, and custom details to personalize your outfit.',
    image: '/images/home/how-it-works-fabric-selection.png',
  },
  {
    num: '03',
    title: 'Tailoring & Fitting',
    description:
      'Expert tailors in Louisville craft your garment, followed by a fitting session for adjustments.',
    image: '/images/home/how-it-works-tailoring.png',
  },
  {
    num: '04',
    title: 'Final Delivery',
    description:
      'Receive your perfectly tailored outfit, ready to wear with confidence.',
    image: '/images/home/how-it-works-delivery.png',
  },
]

export default function HowItWorks() {
  return (
    <section className="relative overflow-visible bg-ink py-16 lg:py-24 lg:h-[500px] md:height-auto lg:mb-[250px] md:mb-auto ">
      {/* Full width background image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("/images/home/how-it-works-background.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 z-1 bg-ink/70" />
      
      {/* Subtle dark fabric texture */}
      <div
        className="pointer-events-none absolute inset-0 z-1 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, rgba(177,158,78,0.15), transparent 40%), radial-gradient(circle at 80% 70%, rgba(125,112,43,0.15), transparent 40%)',
        }}
      />
      
      <div className="container-site relative z-10">
        {/* Centered Title and Subtitle */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="font-display text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            How It Works
          </h2>
          <p className="mt-4 text-base text-white/80 sm:text-lg">
            With expert tailoring and attention to detail, we create linen suits that feel as good as they 
            look, ensuring a personalized experience from start to finish.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <div
              key={step.num}
              className="group relative transform transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex h-full flex-col rounded-2xl bg-white shadow-xl transition-shadow duration-300 group-hover:shadow-2xl">
                {/* Image with curved bottom border */}
                <div className="relative overflow-hidden rounded-t-2xl">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  {/* Curved bottom border overlay */}
                  <div 
                    className="absolute bottom-0 left-0 right-0 h-7"
                    style={{
                      background: 'linear-gradient(to bottom, transparent, white)',
                    }}
                  />
                </div>
                
                {/* Content - flex-grow to equal heights */}
                <div className="flex flex-1 flex-col p-5 pt-4">
                  <span className="font-display text-3xl font-bold text-gold-bright">
                    {step.num}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Spacer to push content up and allow cards to extend outside */}
      <div className="h-32 lg:h-40" />
    </section>
  )
}