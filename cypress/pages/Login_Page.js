// ======= LOCATORS =======
const username = "#user-name";
const password = "#password";
const loginBtn = "#login-button";
const errorMsg = 'h3[data-test="error"]';
const productHeading = ".title";

// ======= FUNCTIONS =======
export function launchSwagLab() {
  cy.visit("https://www.saucedemo.com/");
}
export function loginFunction(uname, pass) {
  cy.get(username).type(uname);
  cy.get(password).type(pass);
  cy.get(loginBtn).click();
}

export function assertErrorMsg(message) {
  cy.get(errorMsg).should("be.visible");
  cy.get(errorMsg).should("have.text", message);
}

export function assertProductHeading() {
  cy.get(productHeading).should("be.visible");
  cy.get(productHeading).should("have.text", "Products"); // assert heading
}
