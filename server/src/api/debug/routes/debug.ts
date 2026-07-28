// Temporary debug routes. Protected by the users-permissions role config —
// keep these off the public role. Used to diagnose the page-image migration
// without needing access to server logs.
export default {
  routes: [
    {
      method: 'GET',
      path: '/debug/run-page-images',
      handler: 'debug.runPageImages',
      config: {
        auth: false, // gated by a shared token check in the controller
      },
    },
  ],
}
