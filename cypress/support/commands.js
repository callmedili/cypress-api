Cypress.Commands.add("createUser", (user) => {
  return cy.request("POST", "/users", user);
});

Cypress.Commands.add("deleteUser", (userId) => {
  return cy.request("DELETE", `/users/${userId}`);
});
