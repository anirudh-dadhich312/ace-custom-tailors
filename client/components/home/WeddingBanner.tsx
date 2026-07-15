import Link from "next/link";

export default function WeddingBanner() {
  return (
    <>
      {/* ================= Mobile ================= */}
      <section className="lg:hidden">
        <div
          className="h-[260px] bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/images/home/wedding-session-banner.png')",
          }}
        />

        <div className="bg-white px-6 py-8">
          <h2 className="font-bebas text-[36px] leading-none text-black">
            Wedding Season
            <br />
            <span className="text-gold">Starts Here</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-black/80">
            Make your big day even more special with a suit as perfect as the
            moment. Custom wedding tailoring for grooms and groomsmen.
          </p>

          <Link
            href="/wedding-suits"
            className="mt-8 inline-flex rounded-btn bg-gold px-7 py-3 text-sm font-semibold text-white"
          >
            Check Now
          </Link>
        </div>
      </section>

      {/* ================= Desktop ================= */}
      <section
        className="relative hidden overflow-hidden bg-cover bg-center bg-no-repeat lg:block"
        style={{
          backgroundImage: "url('/images/home/wedding-banner.png')",
        }}
      >
        <div className="mx-auto grid min-h-[550px] items-center lg:grid-cols-2">
          {/* Left Empty */}
          <div />

          {/* Right Content */}
          <div className="flex justify-start px-16">
            <div className="max-w-lg">
              <h2 className="font-bebas text-6xl leading-none text-black">
                Wedding Season
                <br />
                Starts Here
              </h2>

              <p className="mt-5 text-lg leading-8 text-black/80">
                Make your big day even more special with a suit as perfect as
                the moment. Custom wedding tailoring for grooms and groomsmen.
              </p>

              <Link
                href="/wedding-suits"
                className="mt-8 inline-flex rounded-btn bg-gold px-8 py-3 text-sm font-semibold text-white hover:bg-gold-dark"
              >
                Check Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}