// cypress/support/pages/DashboardPage.ts
// Dashboard Page Object for AirBTent (Authenticated User)

export class DashboardPage {
  get welcomeMessage() {
    return cy.contains(/welcome/i)
  }

  get userName() {
    return cy.contains(/maya/i)
  }

  get activeBookings() {
    return cy.contains(/active bookings/i)
  }

  get totalStays() {
    return cy.contains(/total stays/i)
  }

  get browseListings() {
    return cy.contains(/browse listings/i)
  }

  get myBookings() {
    return cy.contains(/my bookings/i)
  }

  get logoutButton() {
    return cy.get('button:contains("Log out"), a:contains("Log out")').first()
  }

  get userMenu() {
    return cy.get('.user-menu, [class*="user"], header button').first()
  }

  verifyLoggedIn() {
    cy.wait(500)
    this.welcomeMessage.should('exist')
    return this
  }

  logout() {
    this.logoutButton.click()
    return this
  }
}

export const dashboardPage = new DashboardPage()
