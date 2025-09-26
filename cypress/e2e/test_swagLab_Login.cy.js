import {
  launchSwagLab,
  loginFunction,
  assertProductHeading,
  assertErrorMsg,
} from "../pages/Login_Page";

describe("Test the Swag Lab Login Functionality", () => {
  beforeEach(() => {
    launchSwagLab();
  });

  it("Login Success", () => {
    loginFunction("standard_user", "secret_sauce");
    assertProductHeading();
    cy.url().should("include", "inventory.html"); // assert url
  });

  it("Login Failure", () => {
    loginFunction("standard_user", "sample");
    let errorMsg =
      "Epic sadface: Username and password do not match any user in this service";
    assertErrorMsg(errorMsg);
  });

  it("Locked Out User", () => {
    loginFunction("locked_out_user", "secret_sauce");
    let errorMsg = "Epic sadface: Sorry, this user has been locked out.";
    assertErrorMsg(errorMsg);
  });
});
