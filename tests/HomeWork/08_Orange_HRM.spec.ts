import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';

test('Create an OrangeHRM employee, verify admin sign-in and delete the employee through PIM pagination', async ({ page, browser }) => {
    test.setTimeout(180_000);
    page.setDefaultTimeout(15_000);

    // Step 1. Sign in and verify that OrangeHRM opens the dashboard.
    const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
    await page.goto(loginUrl);
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\/dashboard\/index/, { timeout: 15_000 });

    const field = (label: string) => page.locator('.oxd-input-group').filter({
        has: page.getByText(label, { exact: true }),
    });
    const pim = page.getByRole('link', { name: 'PIM', exact: true });
    const employeeId = randomUUID().slice(0, 8);
    const firstName = 'Zara' + employeeId.replace(/[0-9]/g, digit => 'ghijklmnop'[Number(digit)]);
    const lastName = 'Tester';

    // Step 2. Create a dedicated employee so cleanup never targets an existing employee.
    await pim.click();
    await page.getByRole('link', { name: 'Add Employee', exact: true }).click();
    await page.getByPlaceholder('First Name').fill(firstName);
    await page.getByPlaceholder('Last Name').fill(lastName);
    await field('Employee Id').locator('input').fill(employeeId);
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(page).toHaveURL(/\/viewPersonalDetails\/empNumber\/\d+/, { timeout: 20_000 });
    console.log('Created employee', employeeId, firstName, lastName);

    try {
        // Step 3. Open the Add User form in the Admin module.
        await page.getByRole('link', { name: 'Admin', exact: true }).click();
        await page.getByRole('button', { name: 'Add' }).click();
        await expect(page.getByRole('heading', { name: 'Add User' })).toBeVisible();

        await field('User Role').locator('.oxd-select-text').click();
        await page.getByRole('option', { name: 'Admin', exact: true }).click();

        // Step 4. Select only the employee created in PIM.
        await page.getByPlaceholder('Type for hints...').fill(firstName);
        await page.getByRole('option', { name: firstName + ' ' + lastName, exact: true }).click();

        // Step 5. Enable the new account.
        await field('Status').locator('.oxd-select-text').click();
        await page.getByRole('option', { name: 'Enabled', exact: true }).click();

        // Step 6. Give each browser run a unique username and confirm the same password.
        const username = 'qa_user_' + employeeId;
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
    } finally {
        // Step 11. Reopen the full employee list without any search filters.
        await pim.click();
        await expect(page.getByRole('heading', { name: 'Employee Information' })).toBeVisible({ timeout: 15_000 });
        const rows = page.locator('.oxd-table-body').getByRole('row');
        const employee = rows
            .filter({ has: page.getByText(employeeId, { exact: true }) })
            .filter({ has: page.getByText(firstName, { exact: true }) })
            .filter({ has: page.getByText(lastName, { exact: true }) });
        const next = page.locator('button:has(.bi-chevron-right)');

        // Step 12. Wait for each new page of rows before checking for the employee.
        await expect(rows.first()).toBeVisible({ timeout: 15_000 });
        for (let current = 1; ; current++) {
            console.log('Checking PIM page', current);
            if (await employee.count()) break;
            if (!await next.isVisible() || !await next.isEnabled()) {
                throw new Error(`Employee ${employeeId} was not found after ${current} PIM pages`);
            }
            const previous = await rows.first().innerText();
            await next.click();
            await expect.poll(() => rows.first().innerText(), { timeout: 15_000 }).not.toBe(previous);
        }

        // Step 13. Delete only the unique matching row and verify the confirmation.
        await expect(employee).toHaveCount(1);
        await employee.locator('button:has(.bi-trash)').click();
        await page.getByRole('button', { name: 'Yes, Delete' }).click();
        await expect(page.getByText('Successfully Deleted', { exact: true })).toBeVisible();
        await expect(employee).toHaveCount(0);
    }

    if (process.env.PWDEBUG === '1') await page.pause();
});
