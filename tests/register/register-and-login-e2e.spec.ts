import { expect, test } from '@playwright/test';

test.describe('Register & Login - E2E using real HTML structure', () => {
  test('Register new user then login via header form', async ({ page }) => {
    const timestamp = Date.now();
    const username = `testuser_${timestamp}`;
    const firstName = 'Test';
    const lastName = 'User';
    const password = 'TestPassword123!';

    // ========== REGISTER FLOW ==========
    await page.goto('https://buggy.justtestit.org/register');
    await page.waitForLoadState('networkidle');

    await page.locator('input[name="username"]').fill(username);
    await page.locator('input[name="firstName"]').fill(firstName);
    await page.locator('input[name="lastName"]').fill(lastName);
    const passwordInput = page.getByLabel('Password', { exact: true });
    await passwordInput.click();
    await passwordInput.fill(password);
    await passwordInput.blur();
    await page.waitForTimeout(300);

    const confirmPasswordInput = page.getByLabel('Confirm Password');
    await confirmPasswordInput.click();
    await confirmPasswordInput.fill(password);
    await confirmPasswordInput.blur();
    await page.waitForTimeout(300);

    const registerBtn = page.locator('button:has-text("Register")');
    await expect(registerBtn).toBeVisible();
    await registerBtn.click();
    await page.waitForTimeout(1000);

    // ========== LOGIN FLOW (HEADER FORM) ==========
    await page.goto('https://buggy.justtestit.org');
    await page.waitForLoadState('networkidle');

    const headerLoginForm = page

    const loginInput = headerLoginForm.locator('input[name="login"]');
    const passwordInput1 = headerLoginForm.locator('input[name="password"]');
    const loginBtn = headerLoginForm.locator('button:has-text("Login")');

    await expect(loginInput).toBeVisible({ timeout: 10000 });

    await loginInput.fill(username);
    await passwordInput1.fill(password);
    await loginBtn.click();

    await page.waitForTimeout(3000);

    // ========== ASSERT LOGIN SUCCESS ==========
    const userOnHeader = page.getByText(firstName);
    await expect(userOnHeader).toBeVisible({ timeout: 10000 });
  });
});
