import { Page, expect } from "@playwright/test";

export class LoginPage {
  private page: Page;
  private loginLink = "a[href='/login']";
  private emailInput = "input[data-qa='login-email']";
  private passwordInput = "input[data-qa='login-password']";
  private loginButton = "button[data-qa='login-button']";
  private logoutLink = "a[href='/logout']";

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(url: string) {
    await this.page.goto(url);
  }

  async login(email: string, pass: string) {
    await this.page.click(this.loginLink);
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.passwordInput, pass);
    await this.page.click(this.loginButton);
  }

  async verifyDashboardVisible() {
    await expect(this.page.locator(this.logoutLink)).toBeVisible();
  }
}
