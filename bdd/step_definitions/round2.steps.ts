import { Given,When,Then } from "@badeball/cypress-cucumber-preprocessor";

Given("user is in the loginpage",()=>{
    cy.visit("https://the-internet.herokuapp.com/login");
})

When("user enters the username as {string} and password as {string}",(username:string,password:string)=>{
    cy.get("#username").type(username);
    cy.get("#password").type(password);
    cy.get("button[type='submit']").click();
})

Then("user lands in to the mainlanding page",()=>{
    cy.url().should("include","/secure");
})