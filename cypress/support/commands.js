// cypress/support/commands.js
// Adicione seus Custom Commands aqui

Cypress.Commands.add('login', (email, password) => {
  cy.visit('https://app.dsmarketing.com.br/#/login');
  cy.xpath('//*[@id="email"]').should('be.visible').clear().type(email);
  cy.xpath('//*[@id="password"]').should('be.visible').clear().type(password);
  cy.xpath('//button[text()="Entrar"]').should('be.visible').click();
});