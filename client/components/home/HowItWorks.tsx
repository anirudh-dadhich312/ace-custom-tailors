interface Step {
  num: string
  title: string
  description: string
}

const STEPS: Step[] = [
  {
    num: '01',
    title: 'Consultation & Measurement',
    description:
      'Choose your service and get professionally measured in-store or submit measurements online.',
  },
  {
    num: '02',
    title: 'Fabric & Design Selection',
    description:
      'Select from high-quality fabrics, styles, and custom details to personalize your outfit.',
  },
  {
    num: '03',
    title: 'Tailoring & Fitting',
    description:
      'Expert tailors in Louisville craft your garment, followed by a fitting session for adjustments.',
  },
  {
    num: '04',
    title: 'Final Delivery',
    description:
      'Receive your perfectly tailored outfit, ready to wear with confidence.',
  },
]

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 lg:py-20">
      {/* Subtle dark fabric texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, rgba(177,158,78,0.15), transparent 40%), radial-gradient(circle at 80% 70%, rgba(125,112,43,0.15), transparent 40%)',
        }}
      />
      <div className="container-site relative">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-sm text-white/70">
            With expert tailoring and attention to detail, we create suits that
            feel as good as they look — ensuring a personalized experience from
            start to finish.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-lg bg-white p-6 shadow-sm transition-transform hover:-translate-y-1"
            >
              <span className="font-display text-3xl font-bold text-gold-bright">
                {step.num}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
