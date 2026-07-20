import type { Metadata } from "next";
import BuilderWizard from "@/components/suit-builder/BuilderWizard";

export const metadata: Metadata = {
  title: "Build Your Suit | Custom Suit Designer | Ace Custom Tailors",
  description:
    "Design your own bespoke suit step by step — choose fabric, style, lapel, buttons, lining, and fit, then submit for a personalized quote. Ace Custom Tailors, Louisville KY.",
  alternates: {
    canonical: "https://www.acecustomtailors.com/build-your-suit",
  },
  openGraph: {
    title: "Build Your Suit | Ace Custom Tailors",
    description:
      "Design your own bespoke suit step by step and submit for a personalized quote.",
    url: "https://www.acecustomtailors.com/build-your-suit",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

export default function BuildYourSuitPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink">
        <div className="container-site py-12 text-center lg:py-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-bright">
            Bespoke Designer
          </p>
          <h1 className="mt-2 font-bebas text-4xl font-bold text-white sm:text-5xl">
            Build Your Suit
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Design a suit that&rsquo;s uniquely yours. Choose your fabric, style,
            and finishing details, then submit for a personalized quote from our
            master tailors.
          </p>
        </div>
      </section>

      {/* Wizard */}
      <section className="bg-cream/40 py-12 lg:py-16">
        <div className="container-site">
          <BuilderWizard />
        </div>
      </section>
    </>
  );
}
