describe("Registration", () => {
  beforeEach(() => {
    cy.visit("https://demo.guru99.com/test/newtours/register.php");
  });
  it("Fill contact information using fixtures", () => {
    cy.fixture("registration").then((data) => {
      cy.get('input[name="firstName"]').type(data.firstName);
      cy.get('input[name="lastName"]').type(data.lastName);
      cy.get('input[name="phone"]').type(data.phoneNum);
      cy.get('input[name="userName"]').type(data.email);
    });
  });

  it("Fill mailing information using fixtures", () => {
    cy.fixture("registration").then((data) => {
      cy.get('input[name="address1"]').type(data.address);
      cy.get('input[name="city"]').type(data.city);
      cy.get('input[name="state"]').type(data.province);
      cy.get('input[name="postalCode"]').type(data.postal);
      cy.xpath('//select[@name="country"]').select("PHILIPPINES");
      cy.get('select[name="country"]').should("have.value", "PHILIPPINES");
    });
  });
  it("Fill user information using fixtures", () => {
    cy.fixture("registration").then((data) => {
      cy.get('input[name="email"]').type(data.username);
      cy.get('input[name="password"]').type(data.password);
      cy.get('input[name="confirmPassword"]').type(data.password);
    });
  });
  it("All information are filled", () => {
    cy.fixture("registration").then((data) => {
      cy.get('input[name="firstName"]').type(data.firstName);
      cy.get('input[name="lastName"]').type(data.lastName);
      cy.get('input[name="phone"]').type(data.phoneNum);
      cy.get('input[name="userName"]').type(data.email);
      cy.get('input[name="address1"]').type(data.address);
      cy.get('input[name="city"]').type(data.city);
      cy.get('input[name="state"]').type(data.province);
      cy.get('input[name="postalCode"]').type(data.postal);
      cy.xpath('//select[@name="country"]').select("PHILIPPINES");
      cy.get('select[name="country"]').should("have.value", "PHILIPPINES");
      cy.get('input[name="email"]').type(data.username);
      cy.get('input[name="password"]').type(data.password);
      cy.get('input[name="confirmPassword"]').type(data.password);
    });
  });
});
