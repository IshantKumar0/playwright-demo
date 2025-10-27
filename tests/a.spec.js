import { test, expect, chromium } from '@playwright/test';

test('Select city on MakeMyTrip', async () => {
  const browser = await chromium.launch({
    headless: false,
    args: ['--disable-blink-features=AutomationControlled'],
  });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.makemytrip.com/', { waitUntil: 'domcontentloaded' });

  // Close login popup overlay if it appears
  await page.keyboard.press('Escape');

  // Click on From input
  await page.locator('//label[@placeholder="From"]').click();

  // Wait for dropdown to appear
  await page.waitForSelector('//p[contains(text(), "Delhi")]', { state: 'visible' });

  // Click on Delhi option
  await page.locator('//p[contains(text(), "Delhi")]').first().click();

  // Optional: assert selection
  await expect(page.locator('//label[@placeholder="From"]')).toHaveValue(/Delhi/);

  await browser.close();
});
