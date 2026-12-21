// This file runs before every test. Put global settings here.

beforeEach(() => {
  // Start every scenario with a clean browser (no old logins or cookies).
  cy.clearCookies();
  cy.clearLocalStorage();
});
