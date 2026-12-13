import{test,Page, expect}from '@playwright/test';
test.use({
    storageState : './user-session.json',
});
test("Test the wingify website's dashboard pagfe", async({page})=>{
await page.goto("https://app.wingify.com/#/dashboard?accountId=1316532");
await expect (page).toHaveURL(/dashboard/);
console.log("Dashboard loaded-no login needed");
//await page.waitForTimeout(3000);
await page.pause();

});
