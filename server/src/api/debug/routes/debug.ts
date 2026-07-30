// Temporary debug routes. Remove after use. Gated by DEBUG_TOKEN in controllers.
export default {
  routes: [
    {
      method: 'GET',
      path: '/debug/run-women-seed',
      handler: 'debug.runWomenSeed',
      config: { auth: false },
    },
  ],
}
