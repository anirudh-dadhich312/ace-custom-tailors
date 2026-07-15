import Link from "next/link";

export default function WeddingBanner() {
  return (
    <section
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/home/wedding-banner.png')" }}
    >
      {/* Optional overlay for readability */}
      {/* <div className="absolute inset-0 bg-black/10" /> */}

      <div className="relative mx-auto grid min-h-[320px] items-center md:min-h-[500px] md:grid-cols-2 lg:min-h-[550px]">
        {/* Empty column for desktop */}
        <div className="hidden md:block" />

        {/* Content */}
        <div className="flex justify-start px-6 py-10 sm:px-10 lg:px-16">
          <div className="max-w-lg ">
            <h2 className="font-bebas font-medium text-4xl leading-none text-black sm:text-5xl lg:text-6xl">
              Wedding Season
              <br />
              Starts Here
            </h2>

            <p className="mt-4 text-sm leading-7 text-black/80 sm:text-base">
              Make your big day even more special with a suit as perfect as the
              moment. Custom wedding tailoring for grooms and groomsmen.
            </p>

            <Link
              href="/wedding-suits"
              className="mt-8 inline-flex rounded-btn bg-gold px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-dark"
            >
              Check Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}