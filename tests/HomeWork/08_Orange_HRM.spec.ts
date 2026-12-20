import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';

test('Create an enabled OrangeHRM admin account and sign in with it', async ({ page, browser }) => {
    test.setTimeout(90_000);
    page.setDefaultTimeout(15_000);

    // Step 1. Sign in and verify that OrangeHRM opens the dashboard.
    const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
    await page.goto(loginUrl);
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\/dashboard\/index/, { timeout: 15_000 });

    // Step 2. Open the Add User form in the Admin module.
    await page.getByRole('link', { name: 'Admin', exact: true }).click();
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByRole('heading', { name: 'Add User' })).toBeVisible();

    // Step 3. Locate each control by its field label so similar inputs stay distinct.
    const field = (label: string) => page.locator('.oxd-input-group').filter({
        has: page.getByText(label, { exact: true }),
    });
    await field('User Role').locator('.oxd-select-text').click();
    await page.getByRole('option', { name: 'Admin', exact: true }).click();

    // Step 4. Select an employee from the live suggestions. Typing alone leaves the field invalid.
    await page.getByPlaceholder('Type for hints...').fill('a');
    await page.getByRole('option').filter({ hasNotText: /Searching|No Records Found/i }).first().click();

    // Step 5. Enable the new account.
    await field('Status').locator('.oxd-select-text').click();
    await page.getByRole('option', { name: 'Enabled', exact: true }).click();

    // Step 6. Give each browser run a unique username and confirm the same password.
    const username = 'qa_user_' + randomUUID().slice(0, 8);
    const password = 'Hrm#7' + randomUUID().replaceAll('-', '').slice(0, 16);
    await field('Username').locator('input').fill(username);
    await field('Password').locator('input').fill(password);
    await field('Confirm Password').locator('input').fill(password);

    // Step 7. Save and search for this account in the System Users list.
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'System Users' })).toBeVisible({ timeout: 15_000 });
    await field('Username').locator('input').fill(username);
    await page.getByRole('button', { name: 'Search', exact: true }).click();

    // Step 8. Verify the saved role and status on the exact username row.
    const userRow = page.getByRole('row').filter({ has: page.getByText(username, { exact: true }) });
    await expect(userRow).toBeVisible({ timeout: 10_000 });
    try {
        await expect(userRow.getByText('Admin', { exact: true })).toBeVisible();
        await expect(userRow.getByText('Enabled', { exact: true })).toBeVisible();

        // Step 9. Use a separate session so the original admin login cannot mask a failed sign-in.
        const newUserPage = await browser.newPage();
        try {
            await newUserPage.goto(loginUrl);
            await newUserPage.getByPlaceholder('Username').fill(username);
            await newUserPage.getByPlaceholder('Password').fill(password);
            await newUserPage.getByRole('button', { name: 'Login' }).click();
            await expect(newUserPage).toHaveURL(/\/dashboard\/index/, { timeout: 15_000 });
        } finally {
            await newUserPage.close();
        }
    } finally {
        // Step 10. Remove only this run's temporary admin account from the shared demo.
        await userRow.locator('button:has(.bi-trash)').click();
        await page.getByRole('button', { name: 'Yes, Delete' }).click();
        await expect(page.getByText('Successfully Deleted', { exact: true })).toBeVisible();
    }
});
