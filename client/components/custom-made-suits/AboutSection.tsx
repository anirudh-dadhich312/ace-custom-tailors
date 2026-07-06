import { Container, Section } from '@/components/layout/page'
import ContentWithImage from '../common/ContentWithImage'

export default function AboutSection() {
  return (
    <Section className="bg-white  py-16 lg:py-24">
    {/* <section className="relative overflow-visible  py-16 lg:py-24 md:mb-auto"> */}
      <Container>
        <ContentWithImage
          image="/images/custom-made/discover-suit.png"
          imageAlt="Custom Suit"
          eyebrow="CUSTOM MADE SUITS"
          title="DISCOVER YOUR PERFECT FIT WITH OUR CUSTOM SUITS"
          description={[
            "As one of the best online custom tailors, we source our fabrics from the world's most renowned textile mills, ensuring that every piece is crafted using only the finest wool, cashmere, linen, cotton, silk, and premium blended fabrics. Each material is carefully selected for its superior texture, durability, breathability, and refined appearance, allowing you to enjoy unmatched comfort while maintaining a sophisticated look.",
            "Our tailoring process is centered around personalization. Every client has unique preferences, body measurements, and style requirements, which is why we never believe in one-size-fits-all clothing. Whether you prefer a classic fit, modern slim fit, or a completely bespoke design, every garment is custom-made to your exact specifications. From lapel styles and button selections to lining colors, stitching details, and personalized monograms, every element can be customized to create a truly one-of-a-kind masterpiece.Quality is at the heart of everything we do. Our skilled artisans pay close attention to every stitch, seam, and finishing detail to ensure each garment meets the highest standards of tailoring excellence.",
          ]}
          stats={[
            {
              number: '10K+',
              label: 'Happy Customers',
            },
            {
              number: '23K+',
              label: 'Product Delivered',
            },
          ]}
        />
      </Container>
    </Section>
  )
}