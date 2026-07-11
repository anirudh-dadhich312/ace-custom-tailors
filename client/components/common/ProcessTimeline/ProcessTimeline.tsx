import { processSteps } from "@/data/customMadeSuits";
import { Container, Section } from "@/components/layout/page";
import ProcessStep from "./ProcessStep";

const ProcessTimeline = () => {
  return (
    <Section className="bg-white py-20 lg:py-24">
      <Container>

        <div className="mx-auto">

          {/* Header */}
          <div className="mb-16 text-center">

            <h2 className="font-bebas font-medium text-3xl lg:text-[48px] uppercase leading-none text-[#191612]">
              From Fabric To Fit
            </h2>

            <div className="mx-auto mt-5 h-[2px] w-[90px] bg-[#9B8534]" />

          </div>

          {/* Timeline */}
          <div className="grid grid-cols-2 gap-y-10 md:grid-cols-3 lg:grid-cols-6 lg:gap-6">

            {processSteps.map((step, index) => (
              <ProcessStep
                key={step.id}
                {...step}
                isLast={index === processSteps.length - 1}
              />
            ))}

          </div>

        </div>

      </Container>
    </Section>
  );
};

export default ProcessTimeline;