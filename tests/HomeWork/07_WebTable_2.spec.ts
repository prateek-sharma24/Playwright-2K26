import {test, expect} from '@playwright/test';
test("Validate the pagination and webtable in on go", async ({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable")

    await page.getByTestId('page-2').click();
    const row = page.getByRole('row',{name:"Luca Greco"});
    const role = await row.locator('[data-col="role"]').innerText();
    const email =await row.locator('[data-col="email"]').innerText();

    console.log("Role:", role);
    console.log("Email:", email);
});
