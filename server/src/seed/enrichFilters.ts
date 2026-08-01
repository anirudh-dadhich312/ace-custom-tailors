// One-time migration: give every product realistic, VARIED colors / sizes /
// pattern so the shop filters are meaningful. The original seed applied the
// same 5 colors + "Solid" pattern to all products (so those filters matched
// everything), and the women/wedding products were seeded with none (so they
// were excluded whenever a size/colour filter was active).
//
// Strategy: infer a colour + pattern from the product NAME (Black/Navy/Ivory…,
// Striped/Checked/Herringbone…), and assign a standard size run. Idempotent and
// safe to re-run. Gated by ENRICH_FILTERS, or callable on-demand.

const COLOR_BY_KEYWORD: Array<[RegExp, string]> = [
  [/black|jet|charcoal|midnight|ink/i, '#111111'],
  [/navy|blue|indigo/i, '#1f2a44'],
  [/grey|gray|steel|slate|silver/i, '#6b7280'],
  [/brown|camel|tan|beige|khaki/i, '#8a5a2b'],
  [/white|ivory|cream|champagne|pearl/i, '#f5f2ea'],
  [/burgundy|wine|maroon|red|rust/i, '#5a2e2e'],
  [/green|olive|emerald|sage/i, '#3f5a3a'],
  [/pink|blush|rose/i, '#d8a0b0'],
  [/gold|mustard|amber/i, '#c99a2e'],
  [/purple|violet|plum/i, '#5b3a66'],
]

const PATTERN_BY_KEYWORD: Array<[RegExp, string]> = [
  [/stripe|pinstripe/i, 'Striped'],
  [/check|plaid|gingham/i, 'Checked'],
  [/herringbone|tweed/i, 'Herringbone'],
  [/dot|polka/i, 'Dotted'],
  [/floral|print/i, 'Printed'],
]

// A small secondary palette so most products expose 2 colours (better filter UX).
const SECONDARY = ['#111111', '#1f2a44', '#6b7280', '#8a5a2b', '#f5f2ea']

function colorFor(name: string): string {
  for (const [re, hex] of COLOR_BY_KEYWORD) if (re.test(name)) return hex
  return '#111111' // sensible default (black)
}

function patternFor(name: string): string {
  for (const [re, pat] of PATTERN_BY_KEYWORD) if (re.test(name)) return pat
  return 'Solid'
}

function sizesFor(name: string): string[] {
  // Skirts/pants/dresses use women's sizing; suits/shirts use jacket sizing.
  if (/skirt|pant|trouser|dress/i.test(name)) {
    return ['XS', 'S', 'M', 'L', 'XL']
  }
  return ['38', '40', '42', '44', '46', '48']
}

export async function runEnrichFilters(strapi: any) {
  const report: any = { updated: 0, errors: [] }
  const all = await strapi.entityService.findMany('api::product.product', {
    fields: ['id', 'name'],
    limit: 2000,
  })
  for (const p of all as any[]) {
    try {
      const primary = colorFor(p.name)
      // 2-colour set: the inferred colour + one distinct secondary.
      const secondary = SECONDARY.find((c) => c !== primary) as string
      await strapi.entityService.update('api::product.product', p.id, {
        data: {
          colors: [primary, secondary],
          pattern: patternFor(p.name),
          sizes: sizesFor(p.name),
        },
      })
      report.updated++
    } catch (e: any) {
      report.errors.push({ id: p.id, error: e?.message ?? String(e) })
    }
  }
  strapi.log.info(
    `[enrichFilters] done — ${report.updated} products enriched, ${report.errors.length} errors`
  )
  return report
}

export async function enrichFilters(strapi: any) {
  const flag = process.env.ENRICH_FILTERS
  if (!(flag === 'true' || flag === '1')) return
  strapi.log.info('[enrichFilters] ENRICH_FILTERS set — enriching product filters…')
  await runEnrichFilters(strapi)
}
