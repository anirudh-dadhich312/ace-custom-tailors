interface Reason {
  title: string
  description: string
}

const REASONS: Reason[] = [
  {
    title: 'Assured Quality',
    description:
      'Each garment is handcrafted with uncompromising attention to detail, combining premium materials, expert craftsmanship, and timeless tailoring techniques to ensure exceptional quality and lasting elegance.',
  },
  {
    title: 'Best Fabrics',
    description:
      "We handpick luxurious fabrics from the world's finest mills, offering superior comfort, rich textures, exceptional durability, and a sophisticated look tailored to your personal style.",
  },
  {
    title: 'Perfect Fit',
    description:
      'Every suit is individually tailored to your exact measurements, ensuring a flawless fit, unmatched comfort, and a refined silhouette that complements your body with confidence.',
  },
  {
    title: 'Experienced Tailors',
    description:
      'Our experienced master tailors bring decades of expertise, precision, and passion to every garment, crafting bespoke suits that reflect true luxury and exceptional craftsmanship.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-2xl bg-ink p-8 lg:p-12">
          {/* Texture accent */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(circle at 90% 10%, rgba(177,158,78,0.25), transparent 35%), radial-gradient(circle at 10% 90%, rgba(125,112,43,0.2), transparent 35%)',
            }}
          />
          <div className="relative">
            <h2 className="mb-10 text-center text-sm font-medium uppercase tracking-[0.3em] text-gold-bright">
              Why Choose Us?
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {REASONS.map((r) => (
                <div key={r.title}>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold-bright/40 bg-gold/10">
                    <span className="font-display text-lg font-bold text-gold-bright">
                      {r.title.charAt(0)}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold uppercase tracking-wide text-white">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/60">
                    {r.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
