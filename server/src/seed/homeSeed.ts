import { uploadImage, assetPath } from './upload'

// Seed the home-page single-type's hero slides from the current static
// HeroSlider data, so the homepage slider becomes CMS-editable. Idempotent:
// skips if heroSlides already exist. Runs at boot when SEED_HOME=true, or
// on-demand via runHomeSeed.

const SLIDES = [
  {
    heading: 'Bespoke Suits Crafted for Every',
    highlight: 'Occasion',
    subheading:
      'Experience the perfect blend of luxury fabrics, expert craftsmanship and a flawless fit.',
    primaryCtaLabel: 'Book Consultation',
    primaryCtaHref: '/book-appointment',
    secondaryCtaLabel: 'Explore Collections',
    secondaryCtaHref: '/shop',
    image: 'hero-suit.png',
  },
  {
    eyebrow: 'The Finest Made to Measure',
    heading: 'Wedding Day',
    highlight: 'Suits',
    subheading:
      'Make your big day even more memorable with a suit as perfect as the moment.',
    primaryCtaLabel: 'Explore Wedding Suits',
    primaryCtaHref: '/wedding-suits',
    secondaryCtaLabel: 'Wedding Packages',
    secondaryCtaHref: '/wedding-packages',
    image: 'wedding-banner.png',
  },
  {
    eyebrow: 'Tailored for Her',
    heading: "Women's Custom",
    highlight: 'Suits',
    subheading:
      'Sharp, modern tailoring designed to fit and flatter — made to your measurements.',
    primaryCtaLabel: "Shop Women's",
    primaryCtaHref: '/women/custom-suits',
    secondaryCtaLabel: 'Alterations',
    secondaryCtaHref: '/women/alterations',
    image: 'mosaic-women.png',
  },
]

export async function runHomeSeed(strapi: any) {
  const report: any = { created: false, slides: 0, errors: [] }
  try {
    const existing = await strapi.entityService.findMany('api::home-page.home-page', {
      populate: '*',
    })
    const current = Array.isArray(existing) ? existing[0] : existing
    if (current?.heroSlides?.length) {
      report.skipped = true
      return report
    }

    const heroSlides = []
    for (const s of SLIDES) {
      heroSlides.push({
        eyebrow: s.eyebrow,
        heading: s.heading,
        highlight: s.highlight,
        subheading: s.subheading,
        primaryCtaLabel: s.primaryCtaLabel,
        primaryCtaHref: s.primaryCtaHref,
        secondaryCtaLabel: s.secondaryCtaLabel,
        secondaryCtaHref: s.secondaryCtaHref,
        image: await uploadImage(strapi, assetPath(s.image)),
      })
    }

    // Single-types: update the existing record if present, else create.
    if (current?.id) {
      await strapi.entityService.update('api::home-page.home-page', current.id, {
        data: { heroSlides },
      })
    } else {
      await strapi.entityService.create('api::home-page.home-page', {
        data: { heroSlides },
      })
    }
    report.created = true
    report.slides = heroSlides.length
  } catch (e: any) {
    report.errors.push(e?.message ?? String(e))
  }
  strapi.log.info(
    `[homeSeed] done — ${report.slides} slides, ${report.errors.length} errors`
  )
  return report
}

export async function seedHome(strapi: any) {
  const flag = process.env.SEED_HOME
  if (!(flag === 'true' || flag === '1')) return
  strapi.log.info('[homeSeed] SEED_HOME set — seeding homepage hero slides…')
  await runHomeSeed(strapi)
}
