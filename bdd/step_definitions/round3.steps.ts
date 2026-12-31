import { Given,When,Then } from "@badeball/cypress-cucumber-preprocessor";
import { myLoginPage } from "../../commands/pages/MyLoginPage";
import { mySecondPage } from "../../commands/pages/MySecondPage";
// added comments
Given("the user is in the login page",()=>{
    myLoginPage.open();
})

When("the user provides the valid username as {string} and password as {string}",(username:string,password:string)=>{
    myLoginPage.login(username,password);
})

Then("the user lands in to home page",()=>{
    cy.url().should('include','/secure');
})