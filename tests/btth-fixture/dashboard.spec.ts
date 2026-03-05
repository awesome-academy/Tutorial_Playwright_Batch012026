import { expect, test } from './login.fixture';

test('dashboard hiển thị đúng sau khi login', async ({ loggedInPage }) => {
  await expect(loggedInPage.getByText('Swag Labs')).toBeVisible();
  await expect(loggedInPage.getByText('Products')).toBeVisible();
});

test('reuse fixture: verify sauce inventory products', async ({ loggedInPage }) => {
  const inventoryItems = loggedInPage.locator('[data-test="inventory-item"]');
  await expect(inventoryItems).toHaveCount(6);

  await expect(loggedInPage.getByText('Sauce Labs Backpack')).toBeVisible();
  await expect(loggedInPage.getByText('Sauce Labs Bike Light')).toBeVisible();
  await expect(loggedInPage.getByText('Sauce Labs Fleece Jacket')).toBeVisible();
  await expect(loggedInPage.getByText('Sauce Labs Onesie')).toBeVisible();
  await expect(loggedInPage.getByText('Test.allTheThings() T-Shirt (Red)')).toBeVisible();
});

test('mở rộng: thêm 1 sản phẩm vào giỏ hàng', async ({ loggedInPage }) => {
  await loggedInPage.getByRole('button', { name: 'Add to cart' }).first().click();
  await expect(loggedInPage.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
});

test('mở rộng: giỏ hàng hiển thị đúng sản phẩm đã thêm', async ({ loggedInPage }) => {
  await loggedInPage.getByRole('button', { name: 'Add to cart' }).first().click();
  await loggedInPage.locator('[data-test="shopping-cart-link"]').click();

  await expect(loggedInPage).toHaveURL(/.*cart\.html/);
  await expect(loggedInPage.locator('[data-test="inventory-item"]')).toHaveCount(1);
  await expect(loggedInPage.getByText('Sauce Labs Backpack')).toBeVisible();
});
