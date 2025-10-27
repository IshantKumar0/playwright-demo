import { test, expect } from "@playwright/test";

test('Login into OrangeHRM website successfully', async ({ page }) => {
//const browser = await chromium.launch({
    //headless: false,
    //args: ['--disable-blink-features=AutomationControlled'],

  // Step 1: Go to the login page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Step 2: Wait for username input to be visible (they use placeholders, not labels)
  // const usernameInput = page.getByPlaceholder('Username');
  await page.locator('input[name="username"]').fill('Admin');
  //const passwordInput = page.getByPlaceholder('Password');
  await page.locator('input[name="password"]').fill('admin123');

  //await usernameInput.waitFor({ state: 'visible' });
  //await usernameInput.fill('Admin');
  //await passwordInput.fill('admin123');

  // Step 3: Click on Login button
  //const loginButton = page.locator('button:has-text("Login")');
  //await loginButton.click();
  await page.getByRole('button', {name:"Login"} ).click();

  // Step 4: Wait for navigation (dashboard)
  await page.waitForURL('**/dashboard/index');

  // Step 5: Verify successful login
  //await expect(page).toHaveURL('');
}
)
