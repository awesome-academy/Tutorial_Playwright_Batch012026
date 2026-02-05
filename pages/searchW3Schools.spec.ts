import { test, expect } from '@playwright/test';

test('search on w3schools', async ({ page }) => {
  // Navigate to W3Schools
  await page.goto('https://www.w3schools.com/');

  // Wait for the search input and type a query
  const selector = '#tnb-google-search-input';
  await page.waitForSelector(selector, { state: 'visible', timeout: 5000 });
  await page.fill(selector, 'Playwright');

  // Press Enter to submit the search (if applicable)
  await page.press(selector, 'Enter');

  // Small wait for results to load (keep simple for demo)
  await page.waitForTimeout(1500);

  // Verify the input contains the typed value
  const value = await page.inputValue(selector);
  expect(value).toContain('Playwright');
});
