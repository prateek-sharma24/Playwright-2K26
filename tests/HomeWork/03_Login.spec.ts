import { test, expect } from '@playwright/test';

const EMAIL = 'prateek@yopmail.com';
const PASSWORD = 'porter';

test('Login with valid credentials', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');

  const emailInput = page.locator('#email');
  const passwordInput = page.locator('#password');
  const loginButton = page.locator('.login-btn');

  await emailInput.fill(EMAIL);
  await passwordInput.fill(PASSWORD);

  // Confirm the values landed before submitting
  await expect(emailInput).toHaveValue(EMAIL);
  await expect(passwordInput).toHaveValue(PASSWORD);

  await expect(loginButton).toBeEnabled();
  await loginButton.click();


  // Add an assertion for what the page does after login (see below)
});