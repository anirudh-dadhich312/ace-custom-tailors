import {
  BestSellers,
  Faq,
  FittingBooking,
  Hero,
  HowItWorks,
  Rentals,
  Reviews,
  ShopByCategory,
  ShopByOccasion,
  WhyChooseUs,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ShopByOccasion />
      <ShopByCategory />
      <BestSellers />
      <Rentals />
      <HowItWorks />
      <WhyChooseUs />
      <Reviews />
      <FittingBooking />
      <Faq />
    </>
  );
}
