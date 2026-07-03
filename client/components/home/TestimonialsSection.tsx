import { getTestimonials } from '@/lib/strapi'
import type { Testimonial } from '@/lib/types'
import TestimonialsSlider from './TestimonialsSlider'

// Server wrapper: fetches approved testimonials from Strapi, then hands them to
// the client carousel. Falls back to built-in testimonials if Strapi is down.
export default async function TestimonialsSection() {
  let testimonials: Testimonial[] = []
  try {
    const res = await getTestimonials()
    testimonials = res?.data ?? []
  } catch {
    testimonials = []
  }
  return <TestimonialsSlider testimonials={testimonials} />
}
