import {
  categories,
  products,
  weddingPackages,
  productImageFiles,
  shopImageFiles,
  shopProducts,
  productEnrichment,
  faqItems,
  customSuitsPage,
  weddingSuitsPage,
  customDressesPage,
  aboutPage,
  contactInfo,
  madeToMeasurePage,
  alterationsPage,
  womenAlterationsPage,
} from './data'
import { uploadImage, assetPath } from './upload'

// Seeds sample content on boot IF the catalog is empty. Idempotent: once
// products exist, it does nothing. Runs inside Strapi so no API permissions
// are required.
//
// Production gate: seeding only runs when SEED_ENABLED is truthy. Locally it
// defaults ON (SEED_ENABLED unset => seed). In production, set SEED_ENABLED=false
// after the first deploy so redeploys never touch content.
export async function seed(strapi: any) {
  const flag = process.env.SEED_ENABLED
  const seedingEnabled = flag === undefined || flag === 'true' || flag === '1'
  if (!seedingEnabled) {
    strapi.log.info('[seed] SEED_ENABLED is false — skipping seed')
    return
  }

  const existing = await strapi.entityService.count('api::product.product')
  if (existing > 0) {
    // Catalog already seeded — fill any gaps (new shop products / new pages)
    // without wiping existing content.
    await seedShopProductsIfMissing(strapi)
    await seedSingletons(strapi)
    return
  }

  strapi.log.info('[seed] empty catalog — seeding sample content…')

  // --- Upload the shared image pool once, map filename -> media id ----------
  const imageIdByFile: Record<string, number | null> = {}
  for (const file of [...productImageFiles, ...shopImageFiles]) {
    imageIdByFile[file] = await uploadImage(strapi, assetPath(file))
  }
  strapi.log.info(
    `[seed] uploaded ${Object.values(imageIdByFile).filter(Boolean).length} images`
  )
  const imgId = (file?: string) =>
    file && imageIdByFile[file] ? imageIdByFile[file] : null

  // --- Categories (each gets a cycled image) --------------------------------
  // Guard by slug so a partial prior run doesn't cause a unique-slug collision
  // that aborts the whole seed.
  const categoryIdBySlug: Record<string, number> = {}
  let ci = 0
  for (const cat of categories) {
    const image = imgId(productImageFiles[ci % productImageFiles.length])
    ci++
    const existing = await strapi.entityService.findMany(
      'api::category.category',
      { filters: { slug: cat.slug }, limit: 1 }
    )
    const found = Array.isArray(existing) ? existing[0] : existing
    if (found) {
      categoryIdBySlug[cat.slug] = found.id
      continue
    }
    const created = await strapi.entityService.create('api::category.category', {
      data: { ...cat, image },
    })
    categoryIdBySlug[cat.slug] = created.id
  }
  strapi.log.info(`[seed] ensured ${categories.length} categories`)

  // --- Products (enriched + cycled image gallery) ---------------------------
  const createdProductIds: number[] = []
  let pi = 0
  for (const p of products) {
    const { categorySlug, ...rest } = p
    // Give each product a 2-image gallery cycled from the pool.
    const g1 = imgId(productImageFiles[pi % productImageFiles.length])
    const g2 = imgId(productImageFiles[(pi + 1) % productImageFiles.length])
    pi++
    const images = [g1, g2].filter(Boolean)
    const created = await strapi.entityService.create('api::product.product', {
      data: {
        ...rest,
        ...productEnrichment,
        sizes: (rest as any).sizes ?? productEnrichment.suitSizes,
        reviewCount: 12 + pi,
        rating: 4.5,
        category: categoryIdBySlug[categorySlug] ?? null,
        images: images.length ? images : undefined,
        publishedAt: new Date(),
      },
    })
    createdProductIds.push(created.id)
  }
  // Wire "related products" (each links to the next 4 in a ring).
  for (let i = 0; i < createdProductIds.length; i++) {
    const related = [1, 2, 3, 4].map(
      (k) => createdProductIds[(i + k) % createdProductIds.length]
    )
    await strapi.entityService.update(
      'api::product.product',
      createdProductIds[i],
      { data: { relatedProducts: related } }
    )
  }
  strapi.log.info(`[seed] created ${products.length} products (enriched)`)

  // --- Shop products (mirror client/data/shop.ts: 12 items, real images) ----
  await seedShopProductsIfMissing(strapi)

  // --- Wedding packages (each gets an image) --------------------------------
  let wi = 0
  for (const w of weddingPackages) {
    const image = imgId(productImageFiles[wi % productImageFiles.length])
    wi++
    await strapi.entityService.create('api::wedding-package.wedding-package', {
      data: { ...w, image },
    })
  }
  strapi.log.info(`[seed] created ${weddingPackages.length} wedding packages`)

  await seedSingletons(strapi, imageIdByFile)
  strapi.log.info('[seed] done')
}

// Adds the 12 shop products if they are missing (matched by slug). Safe to run
// on an already-seeded catalog — only creates products that don't exist yet.
async function seedShopProductsIfMissing(strapi: any) {
  // Resolve category ids by slug.
  const cats = await strapi.entityService.findMany('api::category.category', {
    fields: ['slug'],
    limit: 100,
  })
  const categoryIdBySlug: Record<string, number> = {}
  for (const c of cats ?? []) categoryIdBySlug[c.slug] = c.id

  const created: number[] = []
  for (const sp of shopProducts) {
    const found = await strapi.entityService.findMany('api::product.product', {
      filters: { slug: sp.slug },
      limit: 1,
    })
    if (found && found.length) continue // already exists

    const image = await uploadImage(strapi, assetPath(sp.img))
    const entity = await strapi.entityService.create('api::product.product', {
      data: {
        // Enrichment first, then per-product fields OVERRIDE it (so each
        // product keeps its own productType/pattern for the shop filters).
        ...productEnrichment,
        sizes: productEnrichment.suitSizes,
        rating: 4.5,
        reviewCount: 24,
        name: sp.name,
        slug: sp.slug,
        productType: sp.productType,
        pattern: (sp as any).pattern ?? productEnrichment.pattern,
        price: sp.price,
        salePrice: sp.salePrice,
        compareAtPrice: sp.price,
        shortDescription: `${sp.name} — expertly tailored for a flawless fit.`,
        description: `${sp.name} crafted from premium fabric with hand-finished detailing.`,
        category: categoryIdBySlug[sp.categorySlug] ?? null,
        images: image ? [image] : undefined,
        isActive: true,
        isFeatured: false,
        publishedAt: new Date(),
      },
    })
    created.push(entity.id)
  }
  // Ring of related products among the newly created shop items.
  for (let i = 0; i < created.length; i++) {
    const related = [1, 2, 3, 4].map((k) => created[(i + k) % created.length])
    await strapi.entityService.update('api::product.product', created[i], {
      data: { relatedProducts: related },
    })
  }
  if (created.length) {
    strapi.log.info(`[seed] added ${created.length} missing shop products`)
  }
}

// Seeds single-type page content (idempotent — only when empty).
async function seedSingletons(
  strapi: any,
  imageIdByFile?: Record<string, number | null>
) {
  const imgId = async (file?: string) => {
    if (!file) return null
    if (imageIdByFile && imageIdByFile[file] !== undefined)
      return imageIdByFile[file]
    return uploadImage(strapi, assetPath(file))
  }

  const buildHero = async (hero: any, heroImageFile?: string) => ({
    ...hero,
    image: await imgId(heroImageFile),
  })

  const buildSections = async (sections: any[] = []) =>
    Promise.all(
      sections.map(async (s) => ({
        eyebrow: s.eyebrow,
        title: s.title,
        body: s.body,
        ctaLabel: s.ctaLabel,
        ctaHref: s.ctaHref,
        image: await imgId(s.imageFile),
      }))
    )

  // FAQ (global)
  const faqExisting = await strapi.entityService.findMany('api::faq.faq')
  if (!faqExisting) {
    await strapi.entityService.create('api::faq.faq', {
      data: { items: faqItems },
    })
    strapi.log.info('[seed] created FAQ')
  }

  // Contact info
  const contactExisting = await strapi.entityService.findMany(
    'api::contact-info.contact-info'
  )
  if (!contactExisting) {
    await strapi.entityService.create('api::contact-info.contact-info', {
      data: contactInfo,
    })
    strapi.log.info('[seed] created contact info')
  }

  // Landing pages + about
  const pages: [string, any][] = [
    ['api::custom-suits-page.custom-suits-page', customSuitsPage],
    ['api::wedding-suits-page.wedding-suits-page', weddingSuitsPage],
    ['api::custom-dresses-page.custom-dresses-page', customDressesPage],
  ]
  for (const [uid, page] of pages) {
    const found = await strapi.entityService.findMany(uid)
    if (found) continue
    await strapi.entityService.create(uid, {
      data: {
        hero: await buildHero(page.hero, page.heroImage),
        sections: await buildSections(page.sections),
        features: page.features,
        faqs: faqItems.slice(0, 4),
        seoTitle: page.seoTitle,
        seoDescription: page.seoDescription,
      },
    })
    strapi.log.info(`[seed] created ${uid}`)
  }

  // About page
  const aboutExisting = await strapi.entityService.findMany(
    'api::about-page.about-page'
  )
  if (!aboutExisting) {
    await strapi.entityService.create('api::about-page.about-page', {
      data: {
        hero: await buildHero(aboutPage.hero, aboutPage.heroImage),
        story: aboutPage.story,
        sections: await buildSections(aboutPage.sections),
        features: aboutPage.features,
        yearsOfExperience: aboutPage.yearsOfExperience,
        stats: aboutPage.stats,
        seoTitle: aboutPage.seoTitle,
        seoDescription: aboutPage.seoDescription,
      },
    })
    strapi.log.info('[seed] created about page')
  }

  // Helpers for the richer new-page components.
  const buildContentWithImage = async (c: any) =>
    c
      ? {
          eyebrow: c.eyebrow,
          title: c.title,
          paragraphs: c.paragraphs,
          stats: c.stats,
          image: await imgId(c.imageFile),
        }
      : undefined
  const buildCtaBanner = async (c: any) =>
    c ? { ...c, image: await imgId(c.imageFile) } : undefined
  const buildFabrics = async (arr: any[] = []) =>
    Promise.all(
      arr.map(async (f) => ({
        name: f.name,
        subtitle: f.subtitle,
        image: await imgId(f.imageFile),
      }))
    )
  const buildRequested = async (arr: any[] = []) =>
    Promise.all(
      arr.map(async (r) => ({
        title: r.title,
        description: r.description,
        items: r.items,
        image: await imgId(r.imageFile),
      }))
    )

  // Made to Measure page
  const mtmExisting = await strapi.entityService.findMany(
    'api::made-to-measure-page.made-to-measure-page'
  )
  if (!mtmExisting) {
    const p = madeToMeasurePage
    await strapi.entityService.create(
      'api::made-to-measure-page.made-to-measure-page',
      {
        data: {
          hero: await buildHero(p.hero, p.heroImage),
          intro: await buildContentWithImage(p.intro),
          fabrics: await buildFabrics(p.fabrics),
          whyChooseEyebrow: p.whyChooseEyebrow,
          whyChooseTitle: p.whyChooseTitle,
          features: p.features,
          processSteps: p.processSteps,
          consultationBanner: await buildCtaBanner(p.consultationBanner),
          faqs: faqItems.slice(0, 4),
          seoTitle: p.seoTitle,
          seoDescription: p.seoDescription,
        },
      }
    )
    strapi.log.info('[seed] created made-to-measure page')
  }

  // Alterations page
  const altExisting = await strapi.entityService.findMany(
    'api::alterations-page.alterations-page'
  )
  if (!altExisting) {
    const p = alterationsPage
    await strapi.entityService.create(
      'api::alterations-page.alterations-page',
      {
        data: {
          hero: await buildHero(p.hero, p.heroImage),
          whyChooseUs: await buildContentWithImage(p.whyChooseUs),
          serviceHighlights: p.serviceHighlights,
          processIntroHeading: p.processIntroHeading,
          processIntroText: p.processIntroText,
          processSteps: p.processSteps,
          requestedServices: await buildRequested(p.requestedServices),
          fitCta: await buildCtaBanner(p.fitCta),
          faqs: faqItems.slice(0, 4),
          seoTitle: p.seoTitle,
          seoDescription: p.seoDescription,
        },
      }
    )
    strapi.log.info('[seed] created alterations page')
  }

  // Women's Alterations page (separate single-type).
  const womenAltExisting = await strapi.entityService.findMany(
    'api::women-alterations-page.women-alterations-page'
  )
  if (!womenAltExisting) {
    const p = womenAlterationsPage
    await strapi.entityService.create(
      'api::women-alterations-page.women-alterations-page',
      {
        data: {
          hero: await buildHero(p.hero, p.heroImage),
          whyChooseUs: await buildContentWithImage(p.whyChooseUs),
          serviceHighlights: p.serviceHighlights,
          fitCta: await buildCtaBanner(p.fitCta),
          faqs: faqItems.slice(0, 4),
          seoTitle: p.seoTitle,
          seoDescription: p.seoDescription,
        },
      }
    )
    strapi.log.info('[seed] created women alterations page')
  }
}
