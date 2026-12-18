import {test,expect} from '@playwright/test';
test("Validate a name and click the checkbox", async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/webtable");

    const row = page.locator("//table[@aria-label='Employee Management System table']/tbody/tr[5]/td[1]");
    const checkbox =row.getByRole('checkbox');
    await checkbox.check();
    await expect(checkbox).toBeChecked();

});
