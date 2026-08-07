import ConsultationBanner from "@/components/build-suit/ConsultationBanner";
import HowItWorks from "@/components/build-suit/HowItWorks";
import FaqAccordion from "@/components/common/FaqAccordion";
import Hero from "@/components/common/Hero";
import BuilderWizard from "@/components/suit-builder/BuilderWizard";

export default function BuildYourSuitPage() {
  return (
    <>
      {/* Hero */}
      <Hero
        backgroundImage="/images/appointment/appointment-banner.png"
        title="Build Your Perfect Suit"
        subtitle="Craft a suit that's uniquely yours with premium fabrics, refined details, and expert tailoring."
        primaryButton={{
          text: "Start Building",
          href: "#builder",
        }}
        textColor="text-white"
        subtitleColor="text-white"
      />

      <HowItWorks />

      {/* Working, submitting suit builder (7 steps → /api/suit-builder). */}
      <section id="builder" className="scroll-mt-24 bg-cream/40 py-12 lg:py-16">
        <div className="mx-auto w-[92%] max-w-[1200px]">
          <div className="mb-8">
            <h2 className="font-bebas text-[40px] leading-none text-[#171717] sm:text-[52px] lg:text-[60px]">
              BUILD YOUR SUIT
            </h2>
            <div className="mt-3 h-[2px] w-[170px] bg-[#9B8538]" />
          </div>
          <BuilderWizard />
        </div>
      </section>

      <ConsultationBanner />

      <FaqAccordion />
    </>
  );
}
