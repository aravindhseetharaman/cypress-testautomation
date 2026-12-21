import { PATHS } from "../../constants/urls";
import { User } from "../../types/user";

// Page object: everything about the login page lives here.
// Tests call these methods and never touch selectors directly.
class LoginPage {
  private selectors = {
    username: "#username",
    password: "#password",
    submit: "button[type='submit']",
    flash: "#flash",
  };

  open(): void {
    cy.visit(PATHS.login);
  }

  login(user: User): void {
    this.loginWith(user.username, user.password);
  }

  loginWith(username: string, password: string): void {
    cy.get(this.selectors.username).clear().type(username);
    cy.get(this.selectors.password).clear().type(password, { log: false });
    cy.get(this.selectors.submit).click();
  }

  flashMessage(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(this.selectors.flash);
  }
}

export const loginPage = new LoginPage();
