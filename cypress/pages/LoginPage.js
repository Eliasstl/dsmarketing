// LoginPage.js — Page Object Model
// Gerado por Dani Teste v2.0 — 23/02/2026

export class LoginPage {

  // ── Seletores ──────────────────────────────────────────
  get emailEl() { return cy.xpath('//*[@id="email"]'); }
  get passwordEl() { return cy.xpath('//*[@id="password"]'); }
  get entrarEl() { return cy.xpath('//button[text()="Entrar"]'); }

  // ── Navegação ──────────────────────────────────────────
  visit() { cy.visit('https://app.dsmarketing.com.br/#/login'); }

  // ── Ações ────────────────────────────────────────────────
  fillEmail(value) { cy.xpath('//*[@id="email"]').should('be.visible').clear().type(value); }

  fillPassword(value) { cy.xpath('//*[@id="password"]').should('be.visible').clear().type(value); }

  entrar() { cy.xpath('//button[text()="Entrar"]').should('be.visible').click(); }

}