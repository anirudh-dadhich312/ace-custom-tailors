import Link from 'next/link'

// Figma "Wedding Season Start Here" banner — cream bg, image left, copy + gold CTA right.
export default function WeddingBanner() {
  return (
    <section className="bg-cream">
      <div className="grid items-center gap-0 md:grid-cols-2">
        {/* Image */}
        <div
          className="h-85 w-full bg-sand bg-cover bg-center md:h-[550px]"
          style={{ backgroundImage: 'url(/images/home/wedding-session-banner.png)' }}
          role="img"
          aria-label="Groom in a tailored wedding tuxedo"
        />
        {/* Copy */}
        <div className="px-6 py-12 md:px-12">
          <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Wedding Season
            <br />
            Starts Here
          </h2>
          <p className="mt-4 max-w-md text-ink/70">
            Make your big day even more special with a suit as perfect as the
            moment. Custom wedding tailoring for grooms and groomsmen.
          </p>
          <Link
            href="/wedding-suits"
            className="mt-6 inline-flex rounded-btn bg-gold px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-dark"
          >
            Check Now
          </Link>
        </div>
      </div>
    </section>
  )
}
