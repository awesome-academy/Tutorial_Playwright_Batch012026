import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../pages/inventoryPage';
import { SauceLoginPage } from '../../pages/sauceLoginPage';

test.describe('Bài tập 3.1', () => {
  let sauceLogin: SauceLoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    sauceLogin = new SauceLoginPage(page);
    inventoryPage = new InventoryPage(page);

    await sauceLogin.goto();
    await sauceLogin.login('standard_user', 'secret_sauce');
  });

  test.afterEach(async ({ page }, testInfo) => {
    // Chụp ảnh nếu test thất bại
    if (testInfo.status !== testInfo.expectedStatus) {
      const fileName = `fail-${testInfo.title.replace(/\s+/g, '-')}.png`;
      await page.screenshot({ path: `test-results/${fileName}` });
      console.log(`[!] Đã chụp ảnh lỗi cho test: ${testInfo.title}`);
    }
    // Logout sau mỗi test
    await inventoryPage.logout();
  });

  // --- TEST CASE 1 ---
  test('Test 1: Kiểm tra URL sau khi login chứa /inventory', async ({ page }) => {
    console.log('Đang chạy Test 1...');
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  // --- TEST CASE 2 ---
  test('Test 2: Kiểm tra sản phẩm đầu tiên hiển thị đúng tên', async ({ page }) => {
    console.log('Đang chạy Test 2...');
    const firstItemName = page.locator('.inventory_item_name').first();

    // Giá trị đúng là 'Sauce Labs Backpack'
    await expect(firstItemName).toHaveText('Sauce Labs Backpack');
  });
});
