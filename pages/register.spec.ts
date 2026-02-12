import { expect, test } from '@playwright/test';

test('register on playwrightvn material page', async ({ page }) => {
  const url = 'https://material.playwrightvn.com/01-xpath-register-page.html';
  await page.goto(url);

  // Fill form fields using locator or getByLabel
  const username = page.getByLabel(/username/i);
  const email = page.getByLabel(/email/i);

  await username.fill('playwright_user_01');
  await email.fill('playwright_user_01@example.com');

  // Gender: check the first radio button
  const radioButtons = page.locator('input[type="radio"]');
  if (await radioButtons.count() > 0) {
    await radioButtons.first().check();
    await expect(radioButtons.first()).toBeChecked();
  }

  // Hobbies: check the first two checkboxes (if present)
  const checkboxes = page.locator('input[type="checkbox"]');
  if (await checkboxes.count() > 0) {
    await checkboxes.nth(0).check();
    await expect(checkboxes.nth(0)).toBeChecked();

    if (await checkboxes.count() > 1) {
      await checkboxes.nth(1).check();
      await expect(checkboxes.nth(1)).toBeChecked();
    }
  }

  // Interested: select an option in the first select
  const selects = page.locator('select');
  if (await selects.count() > 0) {
    await selects.first().selectOption({ index: 1 });
  }

  // Country: select the country dropdown
  const countrySelect = page.locator('select').nth(1);
  if (await countrySelect.count() > 0) {
    await countrySelect.selectOption({ index: 1 });
  }

  // Date of Birth: fill date input
  const dateInput = page.locator('input[type="date"]').first();
  if (await dateInput.count() > 0) {
    await dateInput.fill('1990-01-01');
  }

  // Click Register button using getByRole
  const registerButton = page.getByRole('button', { name: /register|đăng ký/i });
  await registerButton.click();

  // Wait for page to update after form submission
  await page.waitForLoadState('networkidle');

  // Verify: new user appears in the table list (exact match for username cell)
  const userCell = page.getByText('playwright_user_01', { exact: true });
  await expect(userCell).toBeVisible({ timeout: 5000 });
});
