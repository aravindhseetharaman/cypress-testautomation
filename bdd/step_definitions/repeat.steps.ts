import { Given,When,Then } from "@badeball/cypress-cucumber-preprocessor";

Given("user visit the signin page",()=>{
    cy.visit("https://the-internet.herokuapp.com/login");
})
When("user enters the valid username as {string} and password as {string}",(username:string,password:string)=>{
    cy.get("#username").type(username);
    cy.get("#password").type(password);
    cy.get("button[type='submit']").click();
})

Then("user reaches the login screen",()=>{
    cy.url().should("include","/secure");
})