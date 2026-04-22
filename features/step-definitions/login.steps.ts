import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('user is on the login page', async function (this: CustomWorld) {
  await this.loginPage.navigate();
});

When('user enters valid credentials', async function (this: CustomWorld) {
  await this.loginPage.login('navindumalith0@gmail.com', 'Malith123@');
});

Then('user should be redirected to dashboard', async function (this: CustomWorld) {
  await expect(this.page).toHaveURL(/dashboard/);
});

When('user leaves the username and password fields empty', async function (this: CustomWorld) {
  await this.loginPage.emptyCredentials();
});

Then('user should see a validation message', async function (this: CustomWorld) {
  await expect(this.page.locator('text=*Email is required')).toBeVisible();
  await expect(this.page.locator('text=*Password is required')).toBeVisible();
});

When('user leaves the password field empty', async function (this: CustomWorld) {
  await this.loginPage.emptyPassword('navindumalith0@gmail.com');
});

Then('user should see a password validation message', async function (this: CustomWorld) {
  await expect(this.page.locator('text=*Password is required')).toBeVisible();
});

When('user leaves the email field empty', async function (this: CustomWorld) {
  await this.loginPage.emptyEmail('Malith123@');
});

Then('user should see an email validation message', async function (this: CustomWorld) {
  await expect(this.page.locator('text=*Email is required')).toBeVisible();
});