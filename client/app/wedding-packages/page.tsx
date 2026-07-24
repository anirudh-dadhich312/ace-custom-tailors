import type { Metadata } from "next";
import Link from "next/link";
import { getWeddingPackages } from "@/lib/strapi";
import type { WeddingPackage } from "@/lib/types";
import WeddingPackageCard from "@/components/wedding/WeddingPackageCard";

export const metadata: Metadata = {
  title: "Wedding Packages | Group & Groomsmen Tailoring | Ace Custom Tailors",
  description:
    "Coordinated wedding tailoring packages for grooms and groomsmen in Louisville, KY. Group rates, premium fabrics, and priority fittings.",
  alternates: {
    canonical: "https://www.acecustomtailors.com/wedding-packages",
  },
  openGraph: {
    title: "Wedding Packages | Ace Custom Tailors",
    description:
      "Coordinated wedding tailoring packages for grooms and groomsmen.",
    url: "https://www.acecustomtailors.com/wedding-packages",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

export default async function WeddingPackagesPage() {
  let packages: WeddingPackage[] = [];
  try {
    const res = await getWeddingPackages();
    packages = res?.data ?? [];
  } catch {
    packages = [];
  }

  // Mark the middle package as featured for visual emphasis.
  const featuredIndex = packages.length > 1 ? 1 : -1;

  return (
    <>
      {/* Hero */}
      <section className="bg-cream">
        <div className="container-site py-14 text-center lg:py-20">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-bright">
            For Your Big Day
          </p>
          <h1 className="mt-2 font-bebas text-4xl font-bold text-ink sm:text-5xl">
            Wedding Packages
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">
            Coordinated, made-to-measure looks for the groom and the whole
            party — with group rates and priority fittings.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-white py-14 lg:py-20">
        <div className="container-site">
          {packages.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {packages.map((pkg, i) => (
                <WeddingPackageCard
                  key={pkg.id}
                  pkg={pkg}
                  featured={i === featuredIndex}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-black/10 bg-cream/40 p-12 text-center">
              <p className="text-lg font-semibold text-ink">
                Wedding packages coming soon
              </p>
              <p className="mt-2 text-sm text-ink/60">
                Contact us for a custom group quote in the meantime.
              </p>
              <Link
                href="/book-appointment"
                className="mt-6 inline-flex rounded-btn bg-gold px-6 py-3 text-sm font-semibold text-white hover:bg-gold-dark"
              >
                Book a Consultation
              </Link>
            </div>
          )}

          {/* CTA */}
          <div className="mt-14 rounded-2xl bg-ink px-8 py-12 text-center">
            <h2 className="font-bebas text-3xl font-bold text-white">
              Planning a Wedding?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-white/70">
              Book a group consultation and we&rsquo;ll build the perfect look
              for your entire wedding party.
            </p>
            <Link
              href="/book-appointment"
              className="mt-6 inline-flex rounded-btn bg-gold px-6 py-3 text-sm font-semibold text-white hover:bg-gold-dark"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
