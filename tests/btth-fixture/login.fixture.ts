import { test as base, expect, type Page } from '@playwright/test';

interface SauceFixtures {
  loggedInPage: Page;
}

const AUTH_FILE = 'playwright/.auth/auth.json';

export const test = base.extend<SauceFixtures>({
  storageState: AUTH_FILE,

  loggedInPage: async ({ page }, use) => {
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products')).toBeVisible();
    await use(page);
  },
});

export { expect };
