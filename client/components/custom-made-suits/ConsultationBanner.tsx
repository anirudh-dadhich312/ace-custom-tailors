import { Container, Section } from "@/components/layout/page";
import { consultationBanner } from "@/data/customMadeSuits";
import CTABanner from "../common/CTABanner";

const ConsultationBanner = () => {
  return (
    <Section className="bg-white  py-16 lg:py-24">
      <Container>
        <CTABanner
          title={consultationBanner.title}
          subtitle={consultationBanner.subtitle}
          description={consultationBanner.description}
          buttonText={consultationBanner.buttonText}
          image={consultationBanner.image}
        />
      </Container>
    </Section>
  );
};

export default ConsultationBanner;