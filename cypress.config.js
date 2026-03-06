const { defineConfig } = require('cypress')

module.exports = defineConfig({
  projectId: "dkncjn",
  e2e: {
    baseUrl: 'https://localhost:3000/',
    specPattern: 'cypress/integration/**/*.spec.{js,jsx,ts,tsx}',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: false,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 30000,
    supportFile: 'cypress/support/e2e.js',
    // Memory management to prevent crashes
    experimentalMemoryManagement: true,
    numTestsKeptInMemory: 3,
    // Docker-specific configuration
    chromeWebSecurity: false,
    env: {
      // Allow insecure certs for local testing
      allowInsecure: true,
    },
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
})
