import type { Metadata } from "next";
import HeroSlider from "@/components/home/HeroSlider";
import ServicesGrid from "@/components/home/ServicesGrid";
import WeddingBanner from "@/components/home/WeddingBanner";
import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CategoryMosaic from "@/components/home/CategoryMosaic";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Testimonials from "@/components/common/Testimonials/Testimonials";
import GoogleReviews from "@/components/home/GoogleReviews";
import FaqAccordion from "@/components/common/FaqAccordion";
import TrustBadges from "@/components/home/TrustBadges";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import ShopByCategory from "@/components/common/ShopByCateg";
import { PageShell } from "@/components/layout/page";
import { getCategoryTiles, getHomeSlides } from "@/lib/strapi";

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
const categories = [
  { src: "/images/categories/home (1).png", label: "Made to Measure" },
  {
    src: "/images/categories/home (2).png",
    label: "Custom Made Suits",
  },
  { src: "/images/categories/home (3).png", label: "Wedding Suits" },
  {
    src: "/images/categories/home (4).png",
    label: "Alteration",
  },
 { src: "/images/categories/home (1).png", label: "Made to Measure" },

];
export default async function Home() {
  const [cmsCategories, homeSlides] = await Promise.all([
    getCategoryTiles(),
    getHomeSlides(),
  ]);
  const shopCategories = cmsCategories.length > 0 ? cmsCategories : categories;
  return (
    <>
      <HeroSlider slides={homeSlides.length > 0 ? homeSlides : undefined} />
      {/* <ServicesGrid /> */}
      <ShopByCategory title="Shop by Category" categories={shopCategories} />
      <WeddingBanner />
      <HowItWorks />
      <WhyChooseUs />
      <CategoryMosaic />
      <FeaturedProducts />
      <Testimonials />
      <GoogleReviews />
      <FaqAccordion />
      {/* <TrustBadges /> */}
      <SchemaMarkup type="localBusiness" />
    </>
  );
}
