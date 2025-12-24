import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test.describe('Mini Regression Suite', () => {

  test('Login with valid user @smoke @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('dean@gmail.com', '1234');

    await expect(page).toHaveURL(/dean/);
  });

  test('Login with invalid user @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('dean@gmail.com', 'wrongpass');

    await expect(page).not.toHaveURL(/dean/);
  });

  test('Logout from application @smoke @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login('dean@gmail.com', '1234');

    await expect(page).toHaveURL(/dean/);

    await dashboardPage.logout();

    await expect(page).toHaveURL(/login|procurement\.dayeptc\.org/);
  });

});
