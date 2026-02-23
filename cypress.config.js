// cypress.config.js — Gerado por Dani Teste v2.0
module.exports = {
  e2e: {
    baseUrl: process.env.CYPRESS_BASE_URL || 'https://app.dsmarketing.com.br/#/login',
    specPattern: 'cypress/e2e/**/*.feature',
    supportFile: 'cypress/support/e2e.js',
    fixturesFolder: 'cypress/fixtures',
    screenshotsFolder: 'cypress/screenshots',
    videosFolder: 'cypress/videos',
    video: true, screenshotOnRunFailure: true,
    viewportWidth: 1280, viewportHeight: 720,
    defaultCommandTimeout: 10000, pageLoadTimeout: 30000,
    retries: { runMode: 1, openMode: 0 },
    env: { 'cypress-cucumber-preprocessor': { nonGlobalStepDefinitions: false, stepDefinitions: 'cypress/support/step_definitions/**/*.steps.js', json: { enabled: true, output: 'cypress/reports/cucumber-report.json' } } },
    async setupNodeEvents(on, config) {
      const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
      const webpackPreprocessor = require('@cypress/webpack-preprocessor');
      const fs = require('fs'), path = require('path');
      const reportsDir = path.join(process.cwd(), 'cypress', 'reports');
      if (!fs.existsSync(reportsDir)) fs.mkdirSync(reportsDir, { recursive: true });
      await addCucumberPreprocessorPlugin(on, config);
      on('file:preprocessor', webpackPreprocessor({ webpackOptions: { resolve: { extensions: ['.js','.ts'] }, module: { rules: [{ test: /\.feature$/, use: [{ loader: require.resolve('@badeball/cypress-cucumber-preprocessor/webpack'), options: config }] }] } } }));
      return config;
    }
  }
};
