import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../pages/inventoryPage';
import { SauceLoginPage } from '../../pages/sauceLoginPage';

test.describe('Bài tập 3.2', () => {
  let sauceLogin: SauceLoginPage;
  let inventoryPage: InventoryPage;

  // --- NHÓM A: KIỂM TRA SẢN PHẨM ---
  test.describe('Nhóm A Kiểm tra sản phẩm', () => {

    test.beforeEach(async ({ page }) => {
      sauceLogin = new SauceLoginPage(page);
      await sauceLogin.goto();
      await sauceLogin.login('standard_user', 'secret_sauce');
      console.log('Hook Nhóm A: Login và vào trang Inventory');
    });

    test('A1: Kiểm tra số lượng sản phẩm trên trang', async ({ page }) => {
      const items = page.locator('.inventory_item');
      await expect(items).toHaveCount(6);
    });

    test('A2: Kiểm tra nút "Add to cart" hiển thị cho mỗi sản phẩm', async ({ page }) => {
      const addButtons = page.locator('button:has-text("Add to cart")');
      await expect(addButtons).toHaveCount(6);
    });
  });

  // --- NHÓM B: KIỂM TRA GIỎ HÀNG ---
  test.describe('Nhóm B Kiểm tra giỏ hàng', () => {

    test.beforeEach(async ({ page }) => {
      sauceLogin = new SauceLoginPage(page);
      await sauceLogin.goto();
      await sauceLogin.login('standard_user', 'secret_sauce');

      // Setup riêng: Thêm sản phẩm đầu tiên vào giỏ hàng
      await page.locator('.inventory_item').first().locator('button').click();
      console.log('Hook Nhóm B: Login và đã thêm 1 sản phẩm vào giỏ hàng');
    });

    test('B1: Kiểm tra giỏ hàng hiển thị badge số 1', async ({ page }) => {
      const cartBadge = page.locator('.shopping_cart_badge');
      await expect(cartBadge).toHaveText('1');
    });

    test('B2: Kiểm tra trang giỏ hàng có chứa sản phẩm vừa thêm', async ({ page }) => {
      await page.click('.shopping_cart_link');
      const cartItems = page.locator('.cart_item');
      await expect(cartItems).toHaveCount(1);
    });
  });
});
