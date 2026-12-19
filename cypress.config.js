const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "ota29w",
  e2e: {
    baseUrl: "http://localhost:8080",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
