// Reusable checks for API responses.

export function assertStatus(
  response: Cypress.Response<unknown>,
  expected: number
): void {
  expect(response.status, "HTTP status").to.eq(expected);
}

export function assertHasFields(body: object, fields: string[]): void {
  fields.forEach((field) => {
    expect(body, `field "${field}"`).to.have.property(field);
  });
}

//added another set of tests..

