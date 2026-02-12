import { expect, test } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com/';

// 1.1 Login thành công
test('Login successfully with valid credentials', async ({ page }) => {
  await page.goto(BASE_URL);

  // Fill username and password using id selectors
  const usernameInput = page.locator('#user-name');
  const passwordInput = page.locator('#password');
  const loginButton = page.locator('#login-button');

  await usernameInput.fill('standard_user');
  await passwordInput.fill('secret_sauce');
  await loginButton.click();

  // Verify: Redirected to Products page
  await expect(page).toHaveURL(/.*inventory/);

  // Verify: Products page displays correctly
  const pageTitle = page.getByText(/products/i);
  await expect(pageTitle).toBeVisible();

  // Verify: Product list is visible
  const productItems = page.locator('[data-test="inventory-item"]');
  await expect(productItems).toHaveCount(6);
});
