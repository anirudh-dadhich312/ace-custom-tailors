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
import ContentWithImage from "@/components/common/ContentWithImage";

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
      {/* <ContentWithImage
          image="/images/alterations/Rectangle 2747.png"
          imageAlt="measureabout"
          eyebrow="CUSTOM SUITS"
          title="Perfect fit, powerful style, made just for you."
          description={[
            "At Ace Custom Tailors, we specialize in men and women alterations that others shy away from. Whether it's resizing, reshaping, or repairing, our experienced tailors ensure every stitch is perfect.",
          ]}
          stats={[
            {
              number: "10K+",
              label: "Happy Customers",
            },
            {
              number: "23K+",
              label: "Product Delivered",
            },
          ]}
        /> */}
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



