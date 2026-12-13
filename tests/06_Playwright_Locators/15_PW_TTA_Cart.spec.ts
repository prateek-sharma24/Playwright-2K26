import { test, Page, expect } from '@playwright/test';
test("TTA cart invalid_login @epic", async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
    let username =page.getByRole("textbox",{name:"Username"});
    await username.fill("locked_out_user");
    let password = page.getByRole("textbox",{name:"Password"});
    await password.fill("tta_secret")
    let login_button = page.getByRole("button",{name:"Login"});
    await login_button.click();
    let error_msg = await page.getByRole("alert").textContent();
    console.log(error_msg);
    expect(error_msg).toEqual('Epic sadface: Sorry, this user has been locked out.');
    //await page.pause();


});