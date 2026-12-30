import { Given,When,Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I open the login page",() =>{
    cy.visit("/login");
})

When("I signin as {string} with password {string}",(username: string, password:string)=>{
    cy.get("#username").type(username);
    cy.get("#password").type(password);
    cy.get('button[type="submit"]').click();
})

Then("I should land on the secure page",()=>{
    cy.url().should("include","/secure");
})

Then ("I should see the error {string}",(message:string)=>{
    cy.get("#flash").should("contain.text",message);
})

 Given("I open the drop down page",()=>{
    cy.visit("/dropdown");
 })

 When("I choose {string}",(option:string)=>{
    cy.get("#dropdown").select(option);
 })

 Then("the selected value should be {string}",(value:string)=>{
    cy.get("#dropdown").should("have.value",value);
})