import { expect, test } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com/';

test('Add products to cart and verify cart badge counter', async ({ page }) => {
  // Step 1: Login successfully
  await page.goto(BASE_URL);

  const usernameInput = page.locator('#user-name');
  const passwordInput = page.locator('#password');
  const loginButton = page.locator('#login-button');

  await usernameInput.fill('standard_user');
  await passwordInput.fill('secret_sauce');
  await loginButton.click();

  // Verify: Redirected to Products page
  await expect(page).toHaveURL(/.*inventory/);

  // Step 2: Add first product to cart
  const addToCartButtons = page.locator('[data-test*="add-to-cart"]');

  // Add first product
  await addToCartButtons.first().click();

  // Verify: Cart badge shows 1
  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveText('1');

  // Step 3: Add second product to cart
  await addToCartButtons.nth(1).click();

  // Verify: Cart badge shows 2
  await expect(cartBadge).toHaveText('2');
});
