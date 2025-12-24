import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import loginData from '../data/loginData.json';

test.describe('Login – Parameterized Tests', () => {

  for (const data of loginData) {
    test(`${data.testName} @regression`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login(data.email, data.password);

      if (data.shouldPass) {
        await expect(page).toHaveURL(data.expectedUrl);
      } else {
        await expect(page).not.toHaveURL(/dean/);
      }
    });
  }

});
