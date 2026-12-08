import { test, expect } from '@playwright/test';

test('Verify the free trial page', async ({ page }) => {
  await page.goto('https://wingify.com/free-trial');

  const businessEmail = page.locator('#free-trial-step1-email');
  await expect(businessEmail).toBeVisible();
  await businessEmail.fill('prateek@yopmail.com');

  await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox').click();
  await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox').click();

  // The text picks the right button out of the two
  const createButton = page.locator('button:has-text("Create a Free Trial Account")');
  await expect(createButton).toBeEnabled();
  await createButton.click();

  const errorMessage = page.locator('.invalid-reason').first();
  await expect(errorMessage).toContainText("doesn't look like a business domain");
});