import { test, expect } from '@playwright/test';

const USERNAME = 'John Doe';
const PASSWORD = 'ThisIsNotAPassword';

test('Login with valid creds and redirect to make appointment page', async ({ page }) => {
  await page.goto('https://katalon-demo-cura.herokuapp.com/');

  await page.locator('#btn-make-appointment').click();

  const usernameInput = page.locator('#txt-username');
  const passwordInput = page.locator('#txt-password');
  const loginButton = page.locator('#btn-login');

  await usernameInput.fill(USERNAME);
  await passwordInput.fill(PASSWORD);

  await expect(loginButton).toBeEnabled();
  await loginButton.click();

  await expect(page).toHaveURL('https://katalon-demo-cura.herokuapp.com/#appointment');
  await expect(page.locator('h2', { hasText: 'Make Appointment' })).toBeVisible();
});