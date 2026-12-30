import { Given,When,Then } from "@badeball/cypress-cucumber-preprocessor";
// added comments
Given("the user is in the login page",()=>{
    cy.visit("https://the-internet.herokuapp.com/login")
})

When("the user provides the valid username as {string} and password as {string}",(username:string,password:string)=>{
    cy.get("#username").type(username);
    cy.get("#password").type(password);
    cy.get("button[type='submit']").click();
})

Then("the user lands in to home page",()=>{
    cy.url().should('include','/secure');
})