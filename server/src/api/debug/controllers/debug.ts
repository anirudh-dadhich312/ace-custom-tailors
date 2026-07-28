import { runPageImages } from '../../../seed/pageImages'

// Guard: caller must pass ?token=<DEBUG_TOKEN>. Set DEBUG_TOKEN in the Render
// env. Without it set, the endpoint is disabled entirely.
export default {
  async runPageImages(ctx: any) {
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
      const report = await runPageImages(strapi)
      ctx.body = { success: true, report }
    } catch (e: any) {
      ctx.status = 500
      ctx.body = { success: false, error: e?.message ?? String(e), stack: e?.stack }
    }
  },
}
