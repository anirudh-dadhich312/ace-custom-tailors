import { BUSINESS_INFO, CANONICAL_URL } from '@/lib/constants'
import type { Product } from '@/lib/types'
import { strapiMediaUrl } from '@/lib/strapi'

export interface ReviewItem {
  author: string
  rating: number
  text: string
}

export interface FaqItem {
  q: string
  a: string
}

type SchemaProps =
  | { type: 'localBusiness' }
  | { type: 'product'; product: Product }
  | { type: 'breadcrumb'; items: { name: string; url: string }[] }
  | {
      type: 'reviews'
      reviews: ReviewItem[]
      ratingValue: number
      reviewCount: number
    }
  | { type: 'faq'; faqs: FaqItem[] }

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export default function SchemaMarkup(props: SchemaProps) {
  if (props.type === 'localBusiness') {
    return (
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ClothingStore',
          name: BUSINESS_INFO.name,
          description:
            'Expert custom tailoring in Louisville, KY — bespoke suits, shirts, and pants tailored to your measurements.',
          url: CANONICAL_URL,
          email: BUSINESS_INFO.email,
          telephone: BUSINESS_INFO.phone || undefined,
          address: {
            '@type': 'PostalAddress',
            streetAddress: '3042 Bardstown Rd',
            addressLocality: 'Louisville',
            addressRegion: 'KY',
            postalCode: '40205',
            addressCountry: 'US',
          },
          openingHours: 'Mo-Sa 09:00-18:00',
          priceRange: '$$-$$$',
        }}
      />
    )
  }

  if (props.type === 'product') {
    const a = props.product.attributes
    const img = a.images?.data?.[0]?.attributes?.url
    return (
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: a.name,
          description: a.shortDescription || a.description,
          image: img ? strapiMediaUrl(img) : undefined,
          brand: { '@type': 'Brand', name: BUSINESS_INFO.name },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: a.salePrice && a.salePrice > 0 ? a.salePrice : a.price,
            availability: a.isActive
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
            url: `${CANONICAL_URL}/shop/${a.slug}`,
          },
        }}
      />
    )
  }

  if (props.type === 'reviews') {
    return (
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ClothingStore',
          name: BUSINESS_INFO.name,
          url: CANONICAL_URL,
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: props.ratingValue,
            reviewCount: props.reviewCount,
            bestRating: 5,
          },
          review: props.reviews.map((r) => ({
            '@type': 'Review',
            author: { '@type': 'Person', name: r.author },
            reviewRating: {
              '@type': 'Rating',
              ratingValue: r.rating,
              bestRating: 5,
            },
            reviewBody: r.text,
          })),
        }}
      />
    )
  }

  if (props.type === 'faq') {
    if (!props.faqs.length) return null
    return (
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: props.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a,
            },
          })),
        }}
      />
    )
  }

  // breadcrumb
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: props.items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          item: item.url.startsWith('http')
            ? item.url
            : `${CANONICAL_URL}${item.url}`,
        })),
      }}
    />
  )
}
