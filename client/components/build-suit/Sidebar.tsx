"use client";

import { buildSuitSteps } from "@/lib/buildSuitData";
import SidebarItem from "./SidebarItem";

interface SidebarProps {
  currentStep: number;
  onStepChange: (step: number) => void;
}

export default function Sidebar({
  currentStep,
  onStepChange,
}: SidebarProps) {
  return (
    <aside className="w-[170px] bg-[#F5F2E8]">
      {buildSuitSteps.map((step) => (
        <SidebarItem
          key={step.id}
          number={step.id}
          title={step.title}
          active={currentStep === step.id}
          onClick={() => onStepChange(step.id)}
        />
      ))}
    </aside>
  );
}