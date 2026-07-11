import type { Metadata } from 'next'
import HeroSlider from '@/components/home/HeroSlider'
import ServicesGrid from '@/components/home/ServicesGrid'
import WeddingBanner from '@/components/home/WeddingBanner'
import HowItWorks from '@/components/home/HowItWorks'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import CategoryMosaic from '@/components/home/CategoryMosaic'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import Testimonials from '@/components/common/Testimonials/Testimonials'
import FaqAccordion from '@/components/common/FaqAccordion'
import TrustBadges from '@/components/home/TrustBadges'
import SchemaMarkup from '@/components/seo/SchemaMarkup'

export const metadata: Metadata = {
  title: 'Custom Ace Tailor Services for Perfect Fit | Ace Custom Tailors',
  description:
    'Expert tailoring for suits, shirts, and pants with perfect fits. Custom services designed to match your measurements and style with precision and care.',
  alternates: { canonical: 'https://www.acecustomtailors.com/' },
  openGraph: {
    title: 'Custom Ace Tailor Services for Perfect Fit | Ace Custom Tailors',
    description:
      'Expert tailoring for suits, shirts, and pants with perfect fits. Custom services designed to match your measurements and style with precision and care.',
    url: 'https://www.acecustomtailors.com/',
    siteName: 'Ace Custom Tailors',
    type: 'website',
  },
}

export default function Home() {
  return (
    <>
      <HeroSlider />
      <ServicesGrid />
      <WeddingBanner />
      <HowItWorks />
      <WhyChooseUs />
      <CategoryMosaic />
      <FeaturedProducts />
      <Testimonials />
      <FaqAccordion />
      {/* <TrustBadges /> */}
      <SchemaMarkup type="localBusiness" />
    </>
  )
}
