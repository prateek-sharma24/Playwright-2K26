import{test,expect} from '@playwright/test';
test("Verify the Prompt js alert", async({page})=>{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

//Register the alert
page.once('dialog', async dialog=>{
    console.log(dialog.type());
    console.log(dialog.message());

    await dialog.accept("Prateek");
});

//Trigger the alert
const jsPrompt = await page.getByRole('button', {
    name: 'Click for JS Prompt'
}).click();

//Verify the result
await expect(page.locator("#result")).toHaveText("You entered: Prateek")
});