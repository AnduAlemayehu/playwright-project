export class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.emailInput = page.locator('input[type="email"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
  }

  // Actions
  async goto() {
    await this.page.goto('https://procurement.dayeptc.org/', {
      waitUntil: 'domcontentloaded',
    });
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async clickSignIn() {
    await this.signInButton.click();
  }
}
