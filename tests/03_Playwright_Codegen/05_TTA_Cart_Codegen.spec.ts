import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('admin');
  await page.locator('[data-test="username"]').press('Tab');
  await page.locator('[data-test="password"]').fill('password123');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="login-button"]').click();
});