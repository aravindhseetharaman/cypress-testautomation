import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { getPost } from "../../commands/api/postsApi";
import { assertStatus, assertHasFields } from "../../commands/assertions/api";
import { Post } from "../../types/post";

// "alias" = a name we give to a saved value so a later step can use it.
When("I request post number {int}", (id: number) => {
  getPost(id).as("response");
});

Then("the response status should be {int}", (status: number) => {
  cy.get<Cypress.Response<Post>>("@response").then((response) => {
    assertStatus(response, status);
  });
});

Then("the post should have the fields {string}", (fields: string) => {
  const names = fields.split(",").map((f) => f.trim());
  cy.get<Cypress.Response<Post>>("@response").then((response) => {
    assertHasFields(response.body, names);
  });
});

//already have test steps...
