describe("Users API", () => {
  it("should create a user", () => {
    cy.createUser({
      firstName: "Dilya",
      surName: "Test",
    }).then((response) => {
      const userId = response.body.id;

      expect(response.status).to.eq(200);
      expect(response.body.firstName).to.eq("Dilya");
      expect(response.body.surName).to.eq("Test");

      cy.deleteUser(userId);
    });
  });

  it("should update a user", () => {
    cy.createUser({
      firstName: "OldName",
      surName: "OldSurname",
    }).then((createResponse) => {
      const userId = createResponse.body.id;

      cy.request(
        "PUT",
        `/users/${userId}?firstName=NewName&surName=NewSurname`,
      ).then((updateResponse) => {
        expect(updateResponse.status).to.eq(200);
        expect(updateResponse.body.firstName).to.eq("NewName");
        expect(updateResponse.body.surName).to.eq("NewSurname");

        cy.deleteUser(userId);
      });
    });
  });

  it("should delete a user", () => {
    cy.createUser({
      firstName: "Delete",
      surName: "Me",
    }).then((createResponse) => {
      const userId = createResponse.body.id;

      cy.deleteUser(userId).then((response) => {
        expect(response.status).to.eq(200);

        cy.request("GET", "/users").then((usersResponse) => {
          const userExists = usersResponse.body.some(
            (user) => user.id === userId,
          );

          expect(userExists).to.eq(false);
        });
      });
    });
  });
});
