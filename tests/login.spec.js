import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Test Scenarios', () => {

  test('Valid login redirects to dashboard @smoke @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('dean@gmail.com', '1234');

    await expect(page).toHaveURL('https://procurement.dayeptc.org/dean');
  });

  test('Login fails with invalid password @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('dean@gmail.com', 'wrongpass');

    await expect(page).not.toHaveURL(/dean/);
  });

  test('Login fails with empty fields @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.clickSignIn();

    await expect(page.locator('input[type="email"]')).toBeVisible();
  });

});
