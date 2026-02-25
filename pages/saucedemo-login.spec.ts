import { expect, test } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com/';

// 1.1 Login thành công
test('1.1 Login successfully with valid credentials', async ({ page }) => {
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

// 1.2 Login thất bại – Sai mật khẩu
test('1.2 Login failed with incorrect password', async ({ page }) => {
  await page.goto(BASE_URL);

  // Fill username and wrong password
  const usernameInput = page.locator('#user-name');
  const passwordInput = page.locator('#password');
  const loginButton = page.locator('#login-button');

  await usernameInput.fill('standard_user');
  await passwordInput.fill('sai');
  await loginButton.click();

  // Verify: Error message is displayed
  const errorMessage = page.locator('[data-test="error"]');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText(/do not match/i);

  // Verify: Still on login page
  await expect(page).toHaveURL(BASE_URL);
});

// 1.3 Login thất bại – Bỏ trống username
test('1.3 Login failed with empty username', async ({ page }) => {
  await page.goto(BASE_URL);

  // Leave username empty, fill password
  const passwordInput = page.locator('#password');
  const loginButton = page.locator('#login-button');

  await passwordInput.fill('secret_sauce');
  await loginButton.click();

  // Verify: Error message is displayed
  const errorMessage = page.locator('[data-test="error"]');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText(/required/i);

  // Verify: Still on login page
  await expect(page).toHaveURL(BASE_URL);
});

// 1.4 Login với user bị khóa
test('1.4 Login failed with locked out user', async ({ page }) => {
  await page.goto(BASE_URL);

  // Fill locked out user credentials
  const usernameInput = page.locator('#user-name');
  const passwordInput = page.locator('#password');
  const loginButton = page.locator('#login-button');

  await usernameInput.fill('locked_out_user');
  await passwordInput.fill('secret_sauce');
  await loginButton.click();

  // Verify: Error message is displayed
  const errorMessage = page.locator('[data-test="error"]');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText(/locked out/i);

  // Verify: Still on login page
  await expect(page).toHaveURL(BASE_URL);
});
