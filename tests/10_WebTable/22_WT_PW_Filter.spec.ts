import {test,expect} from '@playwright/test';
test("Verify the webtables from Filter method", async({page})=>{
await page.goto("https://awesomeqa.com/webtable.html");
const HelenRow = page.locator('#customers tr').filter({
    hasText : "Helen Bennett"
});
const country = await HelenRow.locator('td').nth(2).innerText();
console.log(`Helen Bennett is In - ${country}`);
await expect (HelenRow.locator('td').nth(2)).toHaveText('UK');
});
