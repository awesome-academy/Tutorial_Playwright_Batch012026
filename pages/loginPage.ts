import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly url = 'https://buggy.justtestit.org/login';

  // Locators for login form elements
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly pageHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators
    this.usernameInput = page.locator('input[name="username"], input[id="username"], input[placeholder*="Username" i]').first();
    this.passwordInput = page.locator('input[name="password"], input[id="password"], input[type="password"]').first();
    this.loginButton = page.locator('button:has-text("Login"), button:has-text("Sign In"), input[type="submit"]').first();
    this.pageHeading = page.locator('h1, h2, h3').first();
  }

  /**
   * Navigate to the login page
   */
  async gotoLoginPage(): Promise<void> {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Fill in the login form with username and password
   */
  async fillLoginForm(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  /**
   * Submit the login form
   */
  async submitForm(): Promise<void> {
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Login with provided credentials
   */
  async login(username: string, password: string): Promise<void> {
    await this.fillLoginForm(username, password);
    await this.submitForm();
  }

  /**
   * Check if login form is visible
   */
  async isLoginFormVisible(): Promise<boolean> {
    return await this.usernameInput.isVisible() && await this.passwordInput.isVisible() && await this.loginButton.isVisible();
  }

  /**
   * Check if login button is enabled
   */
  async isLoginButtonEnabled(): Promise<boolean> {
    return await this.loginButton.isEnabled();
  }

  /**
   * Check if user is on login page
   */
  async isOnLoginPage(): Promise<boolean> {
    return this.page.url().includes('login');
  }

  /**
   * Get error message if present
   */
  async getErrorMessage(): Promise<string | null> {
    const errorLocator = this.page.locator('[role="alert"], .error, .alert-danger, .error-message, text=/error|invalid|incorrect|failed/i');
    const isVisible = await errorLocator.isVisible().catch(() => false);

    if (isVisible) {
      return await errorLocator.textContent();
    }
    return null;
  }

  /**
   * Check if login was successful by looking for welcome/dashboard indicators
   */
  async isLoginSuccessful(): Promise<boolean> {
    // Check if page URL changed from login page
    if (!this.page.url().includes('login')) {
      return true;
    }

    // Check for welcome message or dashboard indicators
    const successIndicators = [
      'text=/Welcome|Dashboard|My Account|Profile|Home|Logout/i',
      'button:has-text("Logout")',
      'a:has-text("Logout")'
    ];

    for (const selector of successIndicators) {
      const element = this.page.locator(selector);
      if (await element.isVisible().catch(() => false)) {
        return true;
      }
    }

    return false;
  }
}
