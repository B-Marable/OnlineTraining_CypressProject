describe("Validate dropdown value", () => {
  beforeEach(() => {
    cy.visit("https://demo.guru99.com/test/newtours/register.php");
  });
  it("Select country dropdown value", () => {
    cy.xpath('//select[@name="country"]').select("ANTARCTICA");
    cy.get('select[name="country"]').should("have.value", "ANTARCTICA");
  });

  it("Validate default dropdown value", () => {
    cy.get('select[name="country"]').should("have.value", "ALBANIA");
  });

  it("Validate total number of dropdown option", () => {
    cy.get('select[name="country"] > option').should("have.length", 264);
  });
});
