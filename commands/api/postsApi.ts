import { API_BASE_URL } from "../../constants/urls";
import { Post } from "../../types/post";

// Calls the posts API. failOnStatusCode:false lets us test 404 cases too.
export function getPost(id: number): Cypress.Chainable<Cypress.Response<Post>> {
  return cy.request<Post>({
    method: "GET",
    url: `${API_BASE_URL}/posts/${id}`,
    failOnStatusCode: false,
  });
}
