import { PATHS } from "../../constants/urls";

class SecurePage {
  private selectors = {
    heading: "h2",
    logout: "a[href='/logout']",
  };

  heading(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(this.selectors.heading);
  }

  assertIsOpen(): void {
    cy.url().should("include", PATHS.secure);
    this.heading().should("contain.text", "Secure Area");
    cy.get(this.selectors.logout).should("be.visible");
  }


logout():void{
    cy.get(this.selectors.logout).click()    
}

}

export const securePage = new SecurePage();
