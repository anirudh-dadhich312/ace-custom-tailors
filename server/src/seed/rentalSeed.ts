import { uploadImage, assetPath } from './upload'

// Seed the rental catalog (categories, featured items, packages) into the three
// rental content-types, mirroring the frontend static data so /rental-suit can
// switch from static to the live API. Idempotent (skips existing slugs) and
// runnable on-demand (returns a report) or via SEED_RENTAL=true at boot.

const CATEGORIES = [
  { title: 'Classic Black Tuxedos', slug: 'classic-black-tuxedos', image: 'rental-classic-black.png', displayOrder: 1 },
  { title: 'White Dinner Jackets', slug: 'white-dinner-jackets', image: 'rental-white-dinner.png', displayOrder: 2 },
  { title: 'Navy Formal Suits', slug: 'navy-formal-suits', image: 'rental-navy-formal.png', displayOrder: 3 },
  { title: 'Wedding Party Rentals', slug: 'wedding-party-rentals', image: 'rental-wedding-party.png', displayOrder: 4 },
  { title: 'Burgundy Tuxedos', slug: 'burgundy-tuxedos', image: 'rental-burgundy.png', displayOrder: 5 },
]

const ITEMS = [
  { title: 'Black Peak Lapel Tuxedo', slug: 'black-peak-lapel-tuxedo', rentalPrice: 129, image: 'rental-black-peak.png', displayOrder: 1 },
  { title: 'Navy Wedding Suit', slug: 'navy-wedding-suit', rentalPrice: 119, image: 'rental-navy-wedding.png', displayOrder: 2 },
  { title: 'White Dinner Jacket', slug: 'white-dinner-jacket', rentalPrice: 139, image: 'rental-white-dinner.png', displayOrder: 3 },
  { title: 'Velvet Tuxedo (Jet Black)', slug: 'velvet-tuxedo-jet-black', rentalPrice: 159, image: 'rental-velvet-black.png', displayOrder: 4 },
  { title: 'Slim Fit Black Suit', slug: 'slim-fit-black-suit', rentalPrice: 109, image: 'rental-slim-fit.png', displayOrder: 5 },
]

const PACKAGES = [
  {
    title: 'CLASSIC PACKAGE',
    slug: 'classic-package',
    description: 'Timeless style for any formal occasion.',
    price: 99,
    featured: false,
    features: ['Jacket', 'Pants', 'Standard Fitting'],
    image: 'rental-classic.png',
    displayOrder: 1,
  },
  {
    title: 'PREMIUM PACKAGE',
    slug: 'premium-package',
    description: 'The perfect balance of style and sophistication.',
    price: 149,
    featured: true,
    features: ['Jacket', 'Pants', 'Shoes', 'Bow Tie / Necktie', 'Pocket Square', 'Garment Bag'],
    image: 'rental-premium.png',
    displayOrder: 2,
  },
  {
    title: 'LUXURY PACKAGE',
    slug: 'luxury-package',
    description: 'The complete look for your most memorable moments.',
    price: 199,
    featured: false,
    features: ['Jacket', 'Pants', 'Shoes', 'Bow Tie / Necktie', 'Pocket Square', 'Garment Bag'],
    image: 'rental-luxury.png',
    displayOrder: 3,
  },
]

export async function runRentalSeed(strapi: any) {
  const report: any = { categories: 0, items: 0, packages: 0, skipped: 0, errors: [] }

  const ensure = async (uid: string, slug: string, build: () => Promise<any>) => {
    try {
      const existing = await strapi.entityService.findMany(uid, {
        filters: { slug },
        limit: 1,
      })
      const found = Array.isArray(existing) ? existing[0] : existing
      if (found) {
        report.skipped++
        return
      }
      await strapi.entityService.create(uid, { data: await build() })
      return true
    } catch (e: any) {
      report.errors.push({ uid, slug, error: e?.message ?? String(e) })
    }
  }

  for (const c of CATEGORIES) {
    const created = await ensure('api::rental-category.rental-category', c.slug, async () => ({
      title: c.title,
      slug: c.slug,
      displayOrder: c.displayOrder,
      isActive: true,
      image: await uploadImage(strapi, assetPath(c.image)),
    }))
    if (created) report.categories++
  }

  for (const it of ITEMS) {
    const created = await ensure('api::rental-item.rental-item', it.slug, async () => ({
      title: it.title,
      slug: it.slug,
      rentalPrice: it.rentalPrice,
      displayOrder: it.displayOrder,
      isFeatured: true,
      isActive: true,
      image: await uploadImage(strapi, assetPath(it.image)),
    }))
    if (created) report.items++
  }

  for (const p of PACKAGES) {
    const created = await ensure('api::rental-package.rental-package', p.slug, async () => ({
      title: p.title,
      slug: p.slug,
      description: p.description,
      price: p.price,
      featured: p.featured,
      features: p.features,
      displayOrder: p.displayOrder,
      isActive: true,
      image: await uploadImage(strapi, assetPath(p.image)),
    }))
    if (created) report.packages++
  }

  strapi.log.info(
    `[rentalSeed] done — ${report.categories} categories, ${report.items} items, ${report.packages} packages, ${report.skipped} skipped, ${report.errors.length} errors`
  )
  return report
}

export async function seedRental(strapi: any) {
  const flag = process.env.SEED_RENTAL
  if (!(flag === 'true' || flag === '1')) return
  strapi.log.info('[rentalSeed] SEED_RENTAL set — seeding rental catalog…')
  await runRentalSeed(strapi)
}
