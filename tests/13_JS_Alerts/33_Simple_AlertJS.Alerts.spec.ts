import{test,expect} from '@playwright/test';
test("Verify JS alerts", async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    //Register for the dialog listner
    page.once('dialog', async dialog=>{
        console.log(dialog.type());
        console.log(dialog.message());
        await dialog.accept();
    });
    //Trigger the alert
    await page.getByRole('button', {
    name: 'Click for JS Alert'
}).click();

//Verify the result
await expect(page.locator('#result')).toHaveText('You successfully clicked an alert')





});
