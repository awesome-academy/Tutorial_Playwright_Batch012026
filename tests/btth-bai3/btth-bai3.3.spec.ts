import { expect, test } from '@playwright/test';
import { InventoryPage } from '../../pages/inventoryPage';
import { SauceLoginPage } from '../../pages/sauceLoginPage';

test.describe('Bài tập 3.3', () => {
  let sauceLogin: SauceLoginPage;
  let inventoryPage: InventoryPage;

  // 1. beforeAll: Chạy DUY NHẤT một lần trước khi tất cả các test bắt đầu
  test.beforeAll(async () => {
    console.log('>>> [INFO] Bắt đầu chạy nhóm test (beforeAll)');
  });

  // 2. beforeEach: Chạy lại trước mỗi test case
  test.beforeEach(async ({ page }) => {
    console.log('--- [Setup] Hook: Đang thực hiện Login (beforeEach) ---');
    sauceLogin = new SauceLoginPage(page);
    inventoryPage = new InventoryPage(page);

    await sauceLogin.goto();
    await sauceLogin.login('standard_user', 'secret_sauce');
  });

  // 3. Test Case 1: Kiểm tra thông tin hiển thị
  test('Test 1: Kiểm tra hiển thị tiêu đề trang Products', async ({ page }) => {
    console.log('Đang thực thi: Test 1');
    const title = page.locator('.title');
    await expect(title).toHaveText('Products');
  });

  // 3. Test Case 2: Cố tình làm FAIL để kiểm tra afterEach
  test('Test 2: Kiểm tra tên sản phẩm (Cố tình FAIL)', async ({ page }) => {
    console.log('Đang thực thi: Test 2 (Kịch bản lỗi)');
    const firstName = page.locator('.inventory_item_name').first();
    await expect(firstName).toHaveText('Sản phẩm không tồn tại');
  });

  // 4. afterEach: Chụp screenshot nếu test thất bại
  test.afterEach(async ({ page }, testInfo) => {
    console.log(`--- [Teardown] Kết quả test: ${testInfo.title} -> ${testInfo.status} ---`);

    if (testInfo.status !== testInfo.expectedStatus) {
      const fileName = `failure-3.3-${testInfo.title.replace(/\s+/g, '-')}.png`;
      await page.screenshot({ path: `test-results/${fileName}` });
      console.log(`[!] CHÚ Ý: Test thất bại. Đã chụp ảnh lỗi: ${fileName}`);
    }
  });

  // 5. afterAll: Chạy DUY NHẤT một lần sau khi tất cả các test kết thúc
  test.afterAll(async () => {
    console.log('<<< [INFO] Kết thúc nhóm test (afterAll)');
  });
});
