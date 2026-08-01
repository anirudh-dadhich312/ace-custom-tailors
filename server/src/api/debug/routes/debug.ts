// Temporary debug route. Remove after use. Gated by DEBUG_TOKEN in controller.
export default {
  routes: [
    {
      method: 'GET',
      path: '/debug/run-home-seed',
      handler: 'debug.runHomeSeed',
      config: { auth: false },
    },
  ],
}
