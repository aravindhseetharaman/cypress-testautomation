// Reusable checks ("assertions"). Every check in the framework goes through here
// so the wording and behaviour stay the same everywhere.

export function assertUrlContains(path: string): void {
  cy.url().should("include", path);
}

export function assertTextVisible(selector: string, text: string): void {
  cy.get(selector).should("be.visible").and("contain.text", text);
}
