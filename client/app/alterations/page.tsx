import {
  AlterationsHero,
  WhyChooseUs,
  ServiceHighlights,
  ProcessSteps,
  RequestedServices,
  FitCta,
  SmileyShelf,
  Testimonials,
} from "@/components/alterations";
import FAQ from "@/components/alterations/FAQ";

export const metadata = {
  title: "Alterations | Ace Custom Tailors",
  description:
    "Masterful alterations for a flawless fit. Explore our tailoring services for men and women.",
};

export default function AlterationsPage() {
  return (
    <main className="bg-ink">
      <AlterationsHero />
      <WhyChooseUs />
      <ServiceHighlights />
      <ProcessSteps />
      <RequestedServices />
      <FitCta />
      <SmileyShelf />
      <Testimonials />
      <FAQ />
    </main>
  );
}



