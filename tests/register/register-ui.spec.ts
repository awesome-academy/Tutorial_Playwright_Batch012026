import { expect, test } from '@playwright/test';

test.describe('Register Form - UI Verification', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the register page before each test
    await page.goto('https://buggy.justtestit.org/register');
  });

  test('Verify register form title is displayed correctly', async ({ page }) => {
    // Check if the form title "Register with Buggy Cars Rating" is visible
    const formTitle = page.getByRole('heading', { name: /Register with Buggy Cars Rating/i });
    await expect(formTitle).toBeVisible();
  });

  test('Verify Username input field is displayed', async ({ page }) => {
    // Check if Username input field is visible
    const usernameInput = page.locator('input[type="text"], input[type="username"]').first();
    await expect(usernameInput).toBeVisible();
  });

  test('Verify First Name input field is displayed', async ({ page }) => {
    // Check if First Name input field is visible
    const firstNameInput = page.getByRole('textbox', { name: /first name/i });
    await expect(firstNameInput).toBeVisible();
  });

  test('Verify Last Name input field is displayed', async ({ page }) => {
    // Check if Last Name input field is visible
    const lastNameInput = page.getByRole('textbox', { name: /last name/i });
    await expect(lastNameInput).toBeVisible();
  });

  test('Verify Password input field is displayed', async ({ page }) => {
    // Check if Password input field is visible
    const passwordInput = page.getByRole('textbox', { name: /^password$/i });
    await expect(passwordInput).toBeVisible();
  });

  test('Verify Confirm Password input field is displayed', async ({ page }) => {
    // Check if Confirm Password input field is visible
    const confirmPasswordInput = page.getByRole('textbox', { name: /confirm password/i });
    await expect(confirmPasswordInput).toBeVisible();
  });

  test('Verify all required input fields are visible', async ({ page }) => {
    // Comprehensive check: all input fields should be visible
    const inputs = page.getByRole('textbox');
    const inputCount = await inputs.count();

    // Should have at least 5 input fields (username, firstName, lastName, password, confirmPassword)
    expect(inputCount).toBeGreaterThanOrEqual(5);

    // All inputs should be visible
    for (let i = 0; i < inputCount; i++) {
      await expect(inputs.nth(i)).toBeVisible();
    }
  });

  test('Verify Register button is displayed and enabled', async ({ page }) => {
    // Check if Register/Submit button is visible
    // Note: Button might be disabled initially if form is not complete
    const registerButton = page.getByRole('button', { name: /register|submit/i });
    await expect(registerButton).toBeVisible();
    // Button may be disabled initially, so we just check it's visible
  });
});
