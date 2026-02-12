import { expect, test } from '@playwright/test';

test('search on w3schools', async ({ page }) => {
  // Navigate to W3Schools
  await page.goto('https://www.w3schools.com/');

  // Create locator for search input (auto wait for actionability)
  const searchInput = page.locator('#tnb-google-search-input');

  // Fill input - locator methods have built-in waiting
  await searchInput.fill('Playwright');

  // Press Enter to submit the search
  await searchInput.press('Enter');

  // Verify the input contains the typed value
  const value = await searchInput.inputValue();
  expect(value).toContain('Playwright');
});
