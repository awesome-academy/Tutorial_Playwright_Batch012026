import { test, expect } from '@playwright/test';

test('register on playwrightvn material page', async ({ page }) => {
  const url = 'https://material.playwrightvn.com/01-xpath-register-page.html';
  await page.goto(url);

  // Robust locators using XPath relative to label text
  const username = page.locator(
    `xpath=//label[contains(translate(normalize-space(.), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'username')]/following::input[1]`
  );
  const email = page.locator(
    `xpath=//label[contains(translate(normalize-space(.), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'email')]/following::input[1]`
  );

  await username.fill('playwright_user_01');
  await email.fill('playwright_user_01@example.com');

  // Gender: try to check a radio (pick first available radio)
  const radios = page.locator('xpath=//input[@type="radio"]');
  if (await radios.count() > 0) {
    await radios.first().check();
    expect(await radios.first().isChecked()).toBeTruthy();
  }

  // Hobbies: check the first two checkboxes (if present)
  const checkboxes = page.locator('xpath=//input[@type="checkbox"]');
  if (await checkboxes.count() > 0) {
    const first = checkboxes.nth(0);
    await first.check();
    expect(await first.isChecked()).toBeTruthy();
    if (await checkboxes.count() > 1) {
      const second = checkboxes.nth(1);
      await second.check();
      expect(await second.isChecked()).toBeTruthy();
    }
  }

  // Interested / selects: try to select an option by index (if select exists)
  const selects = page.locator('select');
  if (await selects.count() > 0) {
    await selects.first().selectOption({ index: 1 }).catch(() => {});
  }

  // Country: try to pick a country select (by name/id or second select)
  const countrySelect = page.locator(
    `xpath=//select[contains(translate(@name, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'country') or contains(translate(@id, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'country')]`
  ).first();
  if (await countrySelect.count() > 0) {
    await countrySelect.selectOption({ index: 1 }).catch(() => {});
  } else if (await selects.count() > 1) {
    await selects.nth(1).selectOption({ index: 1 }).catch(() => {});
  }

  // Date of Birth: attempt to fill date input or a text input for DOB
  const dob = page.locator('xpath=//input[@type="date" or contains(translate(@name, "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz"), "dob") or contains(translate(@id, "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz"), "dob")]').first();
  if (await dob.count() > 0) {
    await dob.fill('1990-01-01').catch(() => {});
  } else {
    const dobText = page.locator('xpath=//input[contains(translate(@placeholder, "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz"), "date") or contains(translate(@placeholder, "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz"), "dob")]').first();
    if (await dobText.count() > 0) await dobText.fill('1990-01-01').catch(() => {});
  }

  // Click Register (button text could be 'Register' or 'Đăng ký')
  const submit = page.locator('xpath=//button[contains(normalize-space(.), "Register") or contains(normalize-space(.), "Đăng ký") or @type="submit"]').first();
  await submit.click();

  // Verify: new user appears in the table list
  const userCell = page.locator('xpath=//table//td[normalize-space()="playwright_user_01"]');
  await expect(userCell).toBeVisible({ timeout: 5000 });
});
