{
  "name": "login",
  "version": "1.0.0",
  "description": "Testes automatizados — login",
  "scripts": {
    "test": "cypress run",
    "test:open": "cypress open",
    "test:bdd": "cypress run --spec \"cypress/e2e/**/*.feature\"",
    "test:smoke": "cypress run --env tags=@smoke",
    "test:report": "cypress run && node scripts/generate-report.js"
  },
  "devDependencies": {
    "cypress": "^12.0.0",
    "@badeball/cypress-cucumber-preprocessor": "^18.0.6",
    "@cypress/webpack-preprocessor": "^6.0.2",
    "webpack": "^5.91.0",
    "multiple-cucumber-html-reporter": "^3.7.0",
    "cypress-xpath": "^2.0.1"
  },
  "cypress-cucumber-preprocessor": {
    "nonGlobalStepDefinitions": false,
    "stepDefinitions": "cypress/support/step_definitions/**/*.steps.js",
    "json": {
      "enabled": true,
      "output": "cypress/reports/cucumber-report.json"
    }
  }
}