import {
  AlterationsHero,
  ServiceHighlights,
  ProcessSteps,
  RequestedServices,
  FitCta,
} from "@/components/alterations";
import FAQ from "@/components/alterations/FAQ";
import ContentWithImage from "@/components/common/ContentWithImage";
import ImageSection from "@/components/common/ImageSection";
import Testimonials from "@/components/common/Testimonials/Testimonials";
import { PageShell } from "@/components/layout/page";
import { fitCta } from "@/lib/alterations-data";

export const metadata = {
  title: "Alterations | Ace Custom Tailors",
  description:
    "Masterful alterations for a flawless fit. Explore our tailoring services for men and women.",
};

export default function AlterationsPage() {
  return (
    <main>
      <AlterationsHero />
      <PageShell>
      <ContentWithImage
          image="/images/alterations/Rectangle 2747.png"
          imageAlt="measureabout"
          eyebrow="ALTERATIONS"
          title="Why Choose Ace for Your Alterations?"
          description={[
          `At Ace Custom Tailors, we specialize in men and women alterations that others shy away from. Whether it’s resizing, reshaping, or repairing, our experienced tailors ensure every stitch is perfect." Visual: Icons or images representing different types of alterations (e.g., resizing a jacket, tapering pants, relining a coat).`,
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
        />
      <ServiceHighlights />
      <ProcessSteps />
      <RequestedServices />
      <FitCta 
      fitCta = {fitCta}
      />
      {/* <SmileyShelf /> */}
      <ImageSection
          image="/images/alterations/Group 1799.png"
          alt="Ace Custom Tailors Gallery"
          width={1120}
          // height={520}
          priority
        />
      <Testimonials/>

      <FAQ />
      </PageShell>
    </main>
  );
}



