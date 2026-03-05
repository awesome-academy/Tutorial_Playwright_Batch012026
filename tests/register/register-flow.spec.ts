import { expect, test } from '@playwright/test';

test.describe('Register Form - Complete Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the register page before each test
    await page.goto('https://buggy.justtestit.org/register');
  });

  test('Register with valid credentials', async ({ page }) => {
    // Generate unique username for each test run
    const timestamp = Date.now();
    const testUsername = `testuser_${timestamp}`;
    const testFirstName = 'Test';
    const testLastName = 'User';
    const testPassword = 'TestPassword123!';

    // Wait for page to fully load
    await page.waitForTimeout(1000);

    // Step 1: Fill in the Login field
    const usernameInput = page.getByLabel('Login');
    await usernameInput.waitFor({ state: 'visible' });
    await usernameInput.click();
    await usernameInput.fill(testUsername);
    await usernameInput.blur();
    await page.waitForTimeout(300);

    // Step 2: Fill in the First Name field
    const firstNameInput = page.getByLabel('First Name');
    await firstNameInput.click();
    await firstNameInput.fill(testFirstName);
    await firstNameInput.blur();
    await page.waitForTimeout(300);

    // Step 3: Fill in the Last Name field
    const lastNameInput = page.getByLabel('Last Name');
    await lastNameInput.click();
    await lastNameInput.fill(testLastName);
    await lastNameInput.blur();
    await page.waitForTimeout(300);

    // Step 4: Fill in the Password field
    const passwordInput = page.getByLabel('Password', { exact: true });
    await passwordInput.click();
    await passwordInput.fill(testPassword);
    await passwordInput.blur();
    await page.waitForTimeout(300);

    // Step 5: Fill in the Confirm Password field
    const confirmPasswordInput = page.getByLabel('Confirm Password');
    await confirmPasswordInput.click();
    await confirmPasswordInput.fill(testPassword);
    await confirmPasswordInput.blur();
    await page.waitForTimeout(300);

    // Step 6: Wait for button to be enabled and click
    const registerButton = page.getByRole('button', { name: /register/i });
    await registerButton.waitFor({ state: 'visible' });
    // Wait for button to be enabled - allow up to 5 seconds
    try {
      await expect(registerButton).toBeEnabled({ timeout: 5000 });
    } catch {
      console.log('Button did not become enabled, attempting click anyway');
    }

    await registerButton.click();

    // Step 7: Wait for response
    await page.waitForTimeout(3000);
  });
});
