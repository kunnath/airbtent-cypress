// cypress/support/pages/LoginPage.ts
// Login Page Object for AirBTent

export class LoginPage {
  private readonly baseUrl = 'http://localhost:3000'

  get guestButton() {
    return cy.get('button:contains("Guest"), a:contains("Guest")').first()
  }

  get emailInput() {
    return cy.get('input[type="text"], input[placeholder*="email"], input[type="email"]').first()
  }

  get passwordInput() {
    return cy.get('input[type="password"]').first()
  }

  get loginButton() {
    return cy.get('button:contains("Log in"), button[type="submit"]').first()
  }

  get errorMessage() {
    return cy.get('.error, .alert, [class*="error"], [class*="alert"]').first()
  }

  visit() {
    cy.visit(this.baseUrl)
    return this
  }

  clickGuestLogin() {
    this.guestButton.click()
    return this
  }

  login(email: string, password: string) {
    this.clickGuestLogin()
    this.emailInput.type(email)
    this.passwordInput.type(password)
    this.loginButton.click()
    return this
  }

  verifyOnLoginPage() {
    this.guestButton.should('be.visible')
    return this
  }
}

export const loginPage = new LoginPage()
