import{test,expect} from '@playwright/test';
test("Verify WebTable with checkbox", async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/webtable");
    //const checkbox =page.locator("//td[text()='Rohan.Mehta']/preceding-sibling::td/input");
   //const checkbox =page.locator("tr:has(td(text('Rohan.Mehta')))").locator('input').first().click();
   //locator chainning
   const checkbox = page.locator("tr:has-text('Rohan.Mehta')").locator('input').first();
await checkbox.click();
    await page.pause();
    //await checkbox.click();
});
