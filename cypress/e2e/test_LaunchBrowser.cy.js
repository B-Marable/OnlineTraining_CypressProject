describe("Test that browser is launching", () => {
  it("Launch Broswer", () => {
    cy.visit("https://example.cypress.io");
  });

  it("Launch Google Broswer", () => {
    cy.visit("https://www.google.com");
  });
});
