import { Page, Locator } from '@playwright/test';

export class LoginPage {
  private page: Page;
  private email: Locator;
  private password: Locator;
  private loginBtn: Locator;
  private passwordErrorMessage: Locator;
  private emailErrorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.email = page.locator('input[type="email"]');
    this.password = page.locator('input[type="password"]');
    this.loginBtn = page.locator('input[type="submit"]');
    this.passwordErrorMessage = page.locator('text=*Password is required');
    this.emailErrorMessage = page.locator('text=*Email is required');
  }

  async navigate() {
    await this.page.goto('https://rahulshettyacademy.com/client');
  }

  async login(emailValue: string, passwordValue: string) {
    await this.email.fill(emailValue);
    await this.password.fill(passwordValue);
    await this.loginBtn.click();
  }

  async emptyCredentials() {
    await this.loginBtn.click();
  }

  async emptyPassword(emailValue: string) {
    await this.email.fill(emailValue);
    await this.password.fill('');
    await this.loginBtn.click();
  }

  async emptyEmail(passwordValue: string) {
    await this.email.fill('');
    await this.password.fill(passwordValue);
    await this.loginBtn.click();
  }

  async getPasswordErrorMessage() {
    return await this.passwordErrorMessage.textContent();
  }

  async getEmailErrorMessage() {
    return await this.emailErrorMessage.textContent();
  }
}