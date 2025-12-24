export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.profileMenu = page.locator('button[aria-label="Profile"]');
    // this.logoutButton = page.getByText('Logout');
    this.logoutButton = page.locator('a.dropdown-item', { hasText: 'Logout' });

  }

  async logout() {
    await this.profileMenu.click();
    await this.logoutButton.click();
  }
}
