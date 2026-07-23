

import BuildSuit from "@/components/build-suit/BuildSuit";
import ConsultationBanner from "@/components/build-suit/ConsultationBanner";
import HowItWorks from "@/components/build-suit/HowItWorks";
import FaqAccordion from "@/components/common/FaqAccordion";
import Hero from "@/components/common/Hero";
import { BuildSuitProvider } from "@/context/BuildSuitContext";


export default function BuildYourSuitPage() {
  return (
    <>
      {/* Hero */}
  <Hero
           backgroundImage="/images/appointment/appointment-banner.png"
           title="Build Your Perfect Suit"
           subtitle="Craft a suit that's uniquely yours with premium fabrics, refined details, and expert tailoring."
           primaryButton={{
             text: "Schedule Your Fitting Today",
             href: "/contact",
           }}
           textColor="text-white"
           subtitleColor="text-white"
         />

         
 
      <HowItWorks/>
              
      <BuildSuitProvider>
        <BuildSuit />
      </BuildSuitProvider>
 
 <ConsultationBanner/>

      <FaqAccordion/>
    </>
  );
}
