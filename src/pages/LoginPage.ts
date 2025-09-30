import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorContainer: Locator;

  constructor(page: Page) {
    // Save the Playwright Page object 
    this.page = page;

    // Define locators
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorContainer = page.locator('.error-message-container');
  }

  
   // Open the login page Using baseURL
  async goto() {
    await this.page.goto('/');
  }

  //filling the loging details
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  
   // Get the error message text shown on invalid login
  async getErrorText(): Promise<string | null> {
    // If the error container is not present return null
    if ((await this.errorContainer.count()) === 0) return null;
    const txt = await this.errorContainer.textContent();
    return txt ? txt.trim() : null;
  }

  
   // helper to check whether we succesfully login or not
  async isLoggedIn(): Promise<boolean> {
    if (this.page.url().includes('inventory')) return true;
    try {
      return await this.page.locator('.inventory_list').isVisible();
    } catch {
      return false;
    }
  }
}
