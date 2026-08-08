import type { Metadata } from "next";
import HeroSlider from "@/components/home/HeroSlider";
import HomeCategory from "@/components/home/HomeCategory";

import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CategoryMosaic from "@/components/home/CategoryMosaic";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import VisitUsInPerson from "@/components/home/VisitUsInPerson";
import Testimonials from "@/components/common/Testimonials/Testimonials";
import GoogleReviews from "@/components/home/GoogleReviews";
import FaqAccordion from "@/components/common/FaqAccordion";

import SchemaMarkup from "@/components/seo/SchemaMarkup";



export const metadata: Metadata = {
  title: "Custom Ace Tailor Services for Perfect Fit | Ace Custom Tailors",
  description:
    "Expert tailoring for suits, shirts, and pants with perfect fits. Custom services designed to match your measurements and style with precision and care.",
  alternates: { canonical: "https://www.acecustomtailors.com/" },
  openGraph: {
    title: "Custom Ace Tailor Services for Perfect Fit | Ace Custom Tailors",
    description:
      "Expert tailoring for suits, shirts, and pants with perfect fits. Custom services designed to match your measurements and style with precision and care.",
    url: "https://www.acecustomtailors.com/",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

export default async function Home() {

  return (
    <>
      <HeroSlider/>
      <HomeCategory />
      <VisitUsInPerson />
      <HowItWorks />
      <WhyChooseUs />
      <CategoryMosaic />
      <FeaturedProducts />
      <Testimonials />
      <GoogleReviews />
      <FaqAccordion />
      
      <SchemaMarkup type="localBusiness" />
    </>
  );
}
