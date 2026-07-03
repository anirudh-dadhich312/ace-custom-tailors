import {
  categories,
  products,
  testimonials,
  weddingPackages,
} from './data'

// Seeds sample content on boot IF the catalog is empty. Idempotent: once
// products exist, it does nothing. Runs inside Strapi so no API permissions
// are required.
export async function seed(strapi: any) {
  const existing = await strapi.entityService.count('api::product.product')
  if (existing > 0) {
    return // already seeded
  }

  strapi.log.info('[seed] empty catalog — seeding sample content…')

  // Categories first (products link to them).
  const categoryIdBySlug: Record<string, number> = {}
  for (const cat of categories) {
    const created = await strapi.entityService.create('api::category.category', {
      data: cat,
    })
    categoryIdBySlug[cat.slug] = created.id
  }
  strapi.log.info(`[seed] created ${categories.length} categories`)

  // Products (resolve category relation, publish immediately).
  for (const p of products) {
    const { categorySlug, ...rest } = p
    await strapi.entityService.create('api::product.product', {
      data: {
        ...rest,
        category: categoryIdBySlug[categorySlug] ?? null,
        publishedAt: new Date(),
      },
    })
  }
  strapi.log.info(`[seed] created ${products.length} products`)

  for (const t of testimonials) {
    await strapi.entityService.create('api::testimonial.testimonial', {
      data: t,
    })
  }
  strapi.log.info(`[seed] created ${testimonials.length} testimonials`)

  for (const w of weddingPackages) {
    await strapi.entityService.create('api::wedding-package.wedding-package', {
      data: w,
    })
  }
  strapi.log.info(`[seed] created ${weddingPackages.length} wedding packages`)

  strapi.log.info('[seed] done')
}
