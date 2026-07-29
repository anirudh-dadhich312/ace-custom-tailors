// Temporary debug route to re-run the page-image migration on demand.
// Remove after use. Gated by DEBUG_TOKEN in the controller.
export default {
  routes: [
    {
      method: 'GET',
      path: '/debug/run-page-images',
      handler: 'debug.runPageImages',
      config: {
        auth: false,
      },
    },
  ],
}
