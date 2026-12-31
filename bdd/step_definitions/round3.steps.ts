import { Given,When,Then } from "@badeball/cypress-cucumber-preprocessor";
import { myLoginPage } from "../../commands/pages/MyLoginPage";
import { mySecondPage } from "../../commands/pages/MySecondPage";
 
// added comments
Given("the user is in the login page",()=>{
    myLoginPage.open();
   //cy.visit("https://the-internet.herokuapp.com/login")
})

When("the user provides the valid username as {string} and password as {string}",(username:string,password:string)=>{
   // cy.get("#username").type(username);
    //cy.get("#password").type(password);
    //cy.get("button[type='submit']").click();
    myLoginPage.login(username,password);
})

Then("the user lands in to home page",()=>{
  mySecondPage.assertIsOpen();
})