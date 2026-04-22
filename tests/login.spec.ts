import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('empty credentials validation', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.emptyCredentials();

  await expect(page.locator('text=*Email is required')).toBeVisible();
  await expect(page.locator('text=*Password is required')).toBeVisible();
});