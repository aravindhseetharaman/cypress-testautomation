import { Given,When,Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I am logged in",()=>{
    cy.visit("/login");
    cy.get("#username").type("tomsmith");
    cy.get("#password").type("SuperSecretPassword!");
    cy.get('button[type="submit"]').click();
})

When("I Logout",()=>{
    cy.contains("Logout").click();
})

Then("I should be on the login page",()=>{
cy.url().should("include","/login");
})

 