// login.steps.js — Step Definitions
// Gerado por Dani Teste v2.0 — 23/02/2026

import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { LoginPage } from '../../pages/LoginPage';

const page = new LoginPage();

Given('que acesso a URL {string}', (url) => { Cypress.on('uncaught:exception', () => false); cy.visit(url); });

When('preencho "email" com {string}', (value) => { page.fillEmail(value); });

When('preencho "password" com {string}', (value) => { page.fillPassword(value); });

When('clico em "Entrar"', () => { page.entrar(); });

Then('a tela exibe o texto {string}', (texto) => { cy.xpath('//button[text()="Falar com suporte"]').should('contain', texto); });
