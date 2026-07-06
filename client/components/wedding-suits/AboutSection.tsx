import { Container, Section } from '@/components/layout/page'
import ContentWithImage from '../common/ContentWithImage'

export default function AboutSection() {
  return (
    <Section className="bg-white  py-16 lg:py-24 ">
      <Container>
        <ContentWithImage
          image="/images/wedding/Rectangle 2747.png"
          imageAlt="Wedding Suit"
          eyebrow="WEDDING SUITS"
          title="Elevate Your Wedding Day with a Suit Tailored Just for You"
          description={[
            "At Ace Custom Tailors, your wedding suit isn’t just clothing—it’s a statement of who you are. Our custom wedding suits are meticulously handcrafted from the world's most luxurious fabrics, ensuring you walk down the aisle with confidence and style. Recognized among the finest tailors in Lexington and Louisville, Ace Custom Tailors brings unmatched craftsmanship to every wedding. Whether you envision a classic black tuxedo, a modern velvet jacket, or a suit that matches the theme of your wedding, we are dedicated to bringing your vision to life.",

            "With every stitch, we ensure that your suit not only fits perfectly but also enhances the significance of your special day. Because at Ace, we believe that every groom deserves to feel as exceptional as he looks — from your perfectly tailored suit to your custom made shoes, every detail of your wedding look is crafted just for you.",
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