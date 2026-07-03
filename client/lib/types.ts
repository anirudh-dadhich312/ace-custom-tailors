// ---------------------------------------------------------------------------
// Strapi v4 shared media shape
// ---------------------------------------------------------------------------

export interface StrapiMedia {
  id: number
  attributes: {
    url: string
    alternativeText: string
    width: number
    height: number
  }
}

// Generic Strapi v4 list/single response envelopes
export interface StrapiResponse<T> {
  data: T
  meta?: {
    pagination?: {
      page: number
      pageSize: number
      pageCount: number
      total: number
    }
  }
}

// ---------------------------------------------------------------------------
// Catalog
// ---------------------------------------------------------------------------

export interface Category {
  id: number
  attributes: {
    name: string
    slug: string
    description: string
    image: { data: StrapiMedia | null }
    displayOrder: number
    isActive: boolean
  }
}

export interface Product {
  id: number
  attributes: {
    name: string
    slug: string
    description: string
    shortDescription: string
    price: number
    salePrice?: number
    category: { data: Category | null }
    images: { data: StrapiMedia[] }
    fabricOptions: string[]
    sizes: string[]
    isCustomizable: boolean
    isFeatured: boolean
    isActive: boolean
    seoTitle?: string
    seoDescription?: string
  }
}

// ---------------------------------------------------------------------------
// Appointments
// ---------------------------------------------------------------------------

export type ServiceType =
  | 'consultation'
  | 'fitting'
  | 'alteration'
  | 'rental'
  | 'measurement'
  | 'wedding-consultation'

export interface Appointment {
  firstName: string
  lastName: string
  email: string
  phone: string
  serviceType: ServiceType
  preferredDate: string
  preferredTime: string
  notes?: string
}

// ---------------------------------------------------------------------------
// Measurements (shared by suit builder + rental)
// ---------------------------------------------------------------------------

export interface Measurements {
  chest?: string
  waist?: string
  hips?: string
  shoulders?: string
  sleeveLength?: string
  trouserWaist?: string
  inseam?: string
  height?: string
  weight?: string
}

// ---------------------------------------------------------------------------
// Suit builder
// ---------------------------------------------------------------------------

export type SuitStyle = 'single-breasted' | 'double-breasted'
export type SuitLapel = 'notch' | 'peak' | 'shawl'
export type SuitButtons = 'one-button' | 'two-button' | 'three-button'
export type SuitLining = 'full' | 'half' | 'unlined'
export type SuitFit = 'slim' | 'regular' | 'relaxed'

export interface SuitBuildOrder {
  customerName: string
  customerEmail: string
  customerPhone?: string
  fabric: string
  style: SuitStyle
  lapel: SuitLapel
  buttons: SuitButtons
  lining: SuitLining
  fit: SuitFit
  measurements: Measurements
  additionalNotes?: string
  totalPrice: number
}

// ---------------------------------------------------------------------------
// Rental
// ---------------------------------------------------------------------------

export type EventType = 'wedding' | 'prom' | 'gala' | 'corporate' | 'other'

export interface RentalOrder {
  customerName: string
  customerEmail: string
  customerPhone?: string
  eventDate: string
  eventType: EventType
  tuxedoStyle: string
  shirtStyle: string
  measurements: Measurements
  accessories: string[]
  rentalStartDate: string
  rentalEndDate: string
}

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------

export interface Testimonial {
  id: number
  attributes: {
    customerName: string
    location: string
    rating: number
    reviewText: string
    displayOrder: number
    source: string
  }
}

// ---------------------------------------------------------------------------
// Wedding packages
// ---------------------------------------------------------------------------

export interface WeddingPackage {
  id: number
  attributes: {
    name: string
    slug: string
    description: string
    minGroupSize: number
    pricePerPerson: number
    includes: string[]
    image: { data: StrapiMedia | null }
    isActive: boolean
  }
}

// ---------------------------------------------------------------------------
// Lead inquiry (contact form)
// ---------------------------------------------------------------------------

export interface LeadInquiry {
  name: string
  email: string
  phone?: string
  serviceInterest?: string
  message: string
  source?: string
}
