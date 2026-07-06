import type { Metadata } from 'next'
import Hero from '@/components/custom-made-suits/Hero'
import AboutSection from '@/components/custom-made-suits/AboutSection'
import { PageShell } from '@/components/layout/page'
import FabricCollection from '@/components/custom-made-suits/FabricCollection'
import WhyChooseUs from '@/components/common/WhyChooseUs/WhyChooseUs'
import ProcessTimeline from '@/components/common/ProcessTimeline/ProcessTimeline'
import ConsultationBanner from '@/components/custom-made-suits/ConsultationBanner'
import Gallery from '@/components/common/Gallery/Gallery'
import Testimonials from '@/components/common/Testimonials/Testimonials'
import CTASection from '@/components/common/CTASection'
import FaqAccordion from '@/components/common/FaqAccordion'
import ImageSection from '@/components/common/ImageSection'

export const metadata: Metadata = {
  title: 'Custom Made Suits | Bespoke Elegance',
  description:
    "Experience bespoke elegance with our tailor-made suits crafted from the world's finest materials. Book a consultation with Ace Custom Tailors in Louisville, KY.",
  alternates: { canonical: 'https://www.acecustomtailors.com/custom-made-suits' },
  openGraph: {
    title: 'Custom Made Suits | Bespoke Elegance | Ace Custom Tailors',
    description:
      "Experience bespoke elegance with our tailor-made suits crafted from the world's finest materials. Book a consultation with Ace Custom Tailors in Louisville, KY.",
    url: 'https://www.acecustomtailors.com/custom-made-suits',
    siteName: 'Ace Custom Tailors',
    type: 'website',
  },
}

export default function CustomMadeSuitsPage() {
  return (
    <PageShell>
      <Hero />
      <AboutSection />
      <FabricCollection/>
      <WhyChooseUs/>
      <ProcessTimeline/>
      <ConsultationBanner/>
      {/* <Gallery/> */}
      <ImageSection
      image="/images/gallery/image 284.png "
      alt="Ace Custom Tailors Gallery"
      width={1120}
      // height={520}
      priority
    />
      <Testimonials/>
      <CTASection/>
      <FaqAccordion/>
    </PageShell>
  )
}
