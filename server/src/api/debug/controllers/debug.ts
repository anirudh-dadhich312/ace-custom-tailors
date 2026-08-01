import { runEnrichFilters } from '../../../seed/enrichFilters'

// Gated by DEBUG_TOKEN (?token=...). Disabled entirely if the env var is unset.
export default {
  async runEnrichFilters(ctx: any) {
    const expected = process.env.DEBUG_TOKEN
    if (!expected) {
      ctx.status = 404
      ctx.body = { error: 'Debug endpoint disabled (no DEBUG_TOKEN set).' }
      return
    }
    if (ctx.query.token !== expected) {
      ctx.status = 401
      ctx.body = { error: 'Bad token.' }
      return
    }
    try {
      const report = await runEnrichFilters(strapi)
      ctx.body = { success: true, report }
    } catch (e: any) {
      ctx.status = 500
      ctx.body = { success: false, error: e?.message ?? String(e), stack: e?.stack }
    }
  },
}
