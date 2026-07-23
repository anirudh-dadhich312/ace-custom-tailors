"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import PreviewPanel from "./PreviewPanel";
import BuilderContent from "./BuilderContent";

export default function BuildSuit() {
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <section className="py-10 md:py-14 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-4">
        {/* Heading */}
        <div className="mb-8 lg:mb-10">
          <h2 className="font-bebas text-[40px] leading-none text-[#171717] sm:text-[52px] lg:text-[64px]">
            BUILD YOUR SUIT
          </h2>

          <div className="mt-3 h-[2px] w-[170px] bg-[#9B8538]" />
        </div>

        {/* Builder */}
        <div
          className="
            flex
            flex-col
            overflow-hidden
            border
            border-[#DDDDDD]
            bg-white

            lg:h-[520px]
            lg:flex-row
            lg:overflow-visible
          "
        >
          {/* Sidebar */}
          <div
            className="
              w-full
              bg-[#F5F2E8]

              lg:w-[160px]
              lg:shrink-0
            "
          >
            <Sidebar
              currentStep={currentStep}
              onStepChange={setCurrentStep}
            />
          </div>

          {/* Content */}
          <main
            className="
              flex-1
              bg-[#FAFAFA]
              px-5
              py-8

              md:px-8
              lg:px-12
              lg:pt-8
              lg:pb-6
            "
          >
            <BuilderContent currentStep={currentStep} />
          </main>

          {/* Preview */}
          <aside
            className="
              w-full
              border-t
              border-[#DDDDDD]
              bg-[#FAFAFA]

              lg:w-[485px]
              lg:shrink-0
              lg:border-t-0
              lg:border-l
            "
          >
            <PreviewPanel />
          </aside>
        </div>
      </div>
    </section>
  );
}