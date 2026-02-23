const report = require('multiple-cucumber-html-reporter');
const path = require('path'), fs = require('fs');
function generateReport(suiteName) {
  suiteName = suiteName || 'login';
  const jsonPath = path.join(__dirname, '../cypress/reports/cucumber-report.json');
  const reportPath = path.join(__dirname, '../cypress/reports/html');
  if (!fs.existsSync(jsonPath)) { console.error('JSON nao encontrado'); return; }
  if (!fs.existsSync(reportPath)) fs.mkdirSync(reportPath, { recursive: true });
  report.generate({ jsonDir: path.join(__dirname, '../cypress/reports'), reportPath, pageTitle: 'Relatorio — login', reportName: 'Dani Teste — Relatorio BDD', displayDuration: true, openReportInBrowser: false });
  console.log('Relatorio gerado.');
}
module.exports = { generateReport };
if (require.main === module) generateReport();
