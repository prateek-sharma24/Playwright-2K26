import{test,expect} from '@playwright/test';
test("Verify the drop down", async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/dropdown");

    const dropDown = page.locator('#dropdown');
    await dropDown.selectOption({ label: "Option 2" });
    await expect(dropDown).toHaveValue("2");

});
