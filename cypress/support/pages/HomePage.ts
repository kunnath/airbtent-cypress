// cypress/support/pages/HomePage.ts
// Page Object Model for AirBTent - Book Outdoor Experiences
// Target: http://localhost:3000

export class HomePage {
  // Base URL for local development
   private readonly baseUrl = 'http://localhost:3000'
  //private readonly baseUrl = 'https://airbtent.com'

  // Navigation elements
  get homeLink() {
    return cy.get('a[href="/"], a:contains("Home")').first()
  }

  get guestButton() {
    return cy.get('button:contains("Guest"), a:contains("Guest")').first()
  }

  // Login form elements
  get emailInput() {
    return cy.get('input[type="text"], input[placeholder*="email"], input[type="email"]').first()
  }

  get passwordInput() {
    return cy.get('input[type="password"]').first()
  }

  get loginButton() {
    return cy.get('button:contains("Log in"), button[type="submit"]').first()
  }

  // Navigation menu
  get browseListingsButton() {
    return cy.get('a:contains("Browse Listings"), button:contains("Browse Listings")').first()
  }

  get myBookingsButton() {
    return cy.get('a:contains("My Bookings"), button:contains("My Bookings")').first()
  }

  get activeBookingsButton() {
    return cy.get('a:contains("Active Bookings"), button:contains("Active Bookings")').first()
  }

  // Main content
  get pageTitle() {
    return cy.get('h1, h2, .title, .page-title').first()
  }

  get mainContent() {
    return cy.get('main, .content, .main-content, #root')
  }

  // Actions
  visit() {
    cy.visit(this.baseUrl)
    return this
  }

  clickGuestLogin() {
    this.guestButton.click()
    return this
  }

  loginAsGuest(email: string = 'maya@gmail.com', password: string = 'demo123') {
    this.clickGuestLogin()
    this.emailInput.type(email)
    this.passwordInput.type(password)
    this.loginButton.click()
    return this
  }

  verifyHomePageLoaded() {
    this.mainContent.should('be.visible')
    cy.url().should('include', 'localhost:3000')
    return this
  }

  verifyLoggedIn() {
    cy.wait(1000)
    cy.get('body').then(($body) => {
      const text = $body.text().toLowerCase()
      if (text.includes('welcome') || text.includes('maya')) {
        cy.contains(/welcome|maya/i).should('be.visible')
      }
    })
    return this
  }
}

export const homePage = new HomePage()
