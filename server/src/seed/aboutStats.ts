// One-time migration: populate the About page's editable `stats` (and correct
// yearsOfExperience) on the EXISTING single-type record.
//
// Why a migration (not the seed): the seed only CREATES the about-page when it
// doesn't exist. The production record was created before the `stats` field was
// added, so it has an empty stats array — meaning the "Product Delivered" /
// "Happy Customer" figures fell back to hardcoded frontend values and couldn't
// be edited from the CMS. This updates the existing record so all three stats
// are real, CMS-editable entries.
//
// Guarded by SEED_ABOUT_STATS so it runs once — set it true, deploy, then unset.
// Idempotent: if stats are already present it does nothing.

const DEFAULT_STATS = [
  { number: '25+', label: 'Years of Experience' },
  { number: '23+', label: 'Product Delivered' },
  { number: '10K+', label: 'Happy Customer' },
]

export async function seedAboutStats(strapi: any) {
  const flag = process.env.SEED_ABOUT_STATS
  if (!(flag === 'true' || flag === '1')) return

  const current: any = await strapi.entityService.findMany(
    'api::about-page.about-page',
    { populate: ['stats'] },
  )
  const record = Array.isArray(current) ? current[0] : current
  if (!record || !record.id) {
    strapi.log.warn('[aboutStats] about-page not found — skipping')
    return
  }

  const hasStats = Array.isArray(record.stats) && record.stats.length > 0
  // Also correct a clearly-wrong yearsOfExperience (e.g. a fat-fingered "4").
  const yearsLooksWrong =
    typeof record.yearsOfExperience !== 'number' ||
    record.yearsOfExperience < 10

  if (hasStats && !yearsLooksWrong) {
    strapi.log.info('[aboutStats] stats already populated — nothing to do')
    return
  }

  const data: any = {}
  if (!hasStats) data.stats = DEFAULT_STATS
  if (yearsLooksWrong) data.yearsOfExperience = 25

  await strapi.entityService.update(
    'api::about-page.about-page',
    record.id,
    { data },
  )
  strapi.log.info(
    `[aboutStats] updated about-page (id=${record.id}) — set: [${Object.keys(
      data,
    ).join(', ')}]`,
  )
}
