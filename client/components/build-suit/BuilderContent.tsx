"use client";

import MeasurementsStep from "./MeasurementsStep";
import OptionGrid from "./OptionGrid";
import { buildSuitOptions } from "@/lib/buildSuitData";

interface Props {
  currentStep: number;
}

export default function BuilderContent({ currentStep }: Props) {
  const content =
    buildSuitOptions[currentStep as keyof typeof buildSuitOptions];
    

    if (currentStep === 7) {
  return <MeasurementsStep/>;
}

  return (
    <OptionGrid
      currentStep={currentStep}
      title={content.title}
      subtitle={content.subtitle}
      options={content.options}
    />
  );
}