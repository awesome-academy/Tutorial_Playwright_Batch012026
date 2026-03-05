import { Locator, Page } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;
  readonly url = 'https://buggy.justtestit.org/register';

  // Locators for form elements
  readonly usernameInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly registerButton: Locator;
  readonly formTitle: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with multiple selectors to handle different HTML structures
    this.usernameInput = page.locator('input[name="username"], input[id="username"], input[placeholder*="Username" i]').first();
    this.firstNameInput = page.locator('input[name="firstName"], input[name="first_name"], input[id="firstName"], input[placeholder*="First Name" i]').first();
    this.lastNameInput = page.locator('input[name="lastName"], input[name="last_name"], input[id="lastName"], input[placeholder*="Last Name" i]').first();
    this.passwordInput = page.locator('input[name="password"], input[id="password"], input[type="password"]').first();
    this.confirmPasswordInput = page.locator('input[name="confirmPassword"], input[name="confirm_password"], input[id="confirmPassword"], input[type="password"]').nth(1);
    this.registerButton = page.locator('button:has-text("Register"), button:has-text("Submit"), input[type="submit"]').first();
    this.formTitle = page.locator('h1, h2, h3').first();
  }

  /**
   * Navigate to the register page
   */
  async goto(): Promise<void> {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Fill in the registration form with provided data
   */
  async fillRegistrationForm(username: string, firstName: string, lastName: string, password: string, confirmPassword: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(confirmPassword);
  }

  /**
   * Submit the registration form
   */
  async submitForm(): Promise<void> {
    await this.registerButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Register with all required information
   */
  async registerWithCredentials(username: string, firstName: string, lastName: string, password: string, confirmPassword: string): Promise<void> {
    await this.fillRegistrationForm(username, firstName, lastName, password, confirmPassword);
    await this.submitForm();
  }

  /**
   * Check if form title is visible and has expected text
   */
  async isFormTitleVisible(): Promise<boolean> {
    return await this.formTitle.isVisible();
  }

  /**
   * Check if all required input fields are visible
   */
  async areAllInputsVisible(): Promise<boolean> {
    const fields = [
      this.usernameInput,
      this.firstNameInput,
      this.lastNameInput,
      this.passwordInput,
      this.confirmPasswordInput
    ];

    for (const field of fields) {
      if (!(await field.isVisible())) {
        return false;
      }
    }
    return true;
  }

  /**
   * Check if register button is enabled
   */
  async isRegisterButtonEnabled(): Promise<boolean> {
    return await this.registerButton.isEnabled();
  }

  /**
   * Get error message if present
   */
  async getErrorMessage(): Promise<string | null> {
    const errorLocator = this.page.locator('[role="alert"], .error, .alert-danger, text=/error|invalid|required/i');
    const isVisible = await errorLocator.isVisible().catch(() => false);

    if (isVisible) {
      return await errorLocator.textContent();
    }
    return null;
  }
}
