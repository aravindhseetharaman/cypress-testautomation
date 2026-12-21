import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { loginPage } from "../../commands/pages/LoginPage";
import { securePage } from "../../commands/pages/SecurePage";
import { assertUrlContains } from "../../commands/assertions/common";
import { PATHS } from "../../constants/urls";
import { VALID_USER, WRONG_PASSWORD_USER } from "../../testdata/users";

Given("I am on the login page", () => {
  loginPage.open();
});

When("I log in with valid credentials", () => {
  loginPage.login(VALID_USER);
});

When("I log in with a wrong password", () => {
  loginPage.login(WRONG_PASSWORD_USER);
});

When(
  "I log in with username {string} and password {string}",
  (username: string, password: string) => {
    loginPage.loginWith(username, password);
  }
);

Then("I should see the secure area", () => {
  securePage.assertIsOpen();
});

Then("I should stay on the login page", () => {
  assertUrlContains(PATHS.login);
});

Then("I should see the message {string}", (message: string) => {
  loginPage.flashMessage().should("be.visible").and("contain.text", message);
});
