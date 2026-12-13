import {test, expect} from '@playwright/test';
test("Verify the error message in the wingify login", async({page})=>{
    await page.goto("https://app.wingify.com/#/login");
    let username_input_field= page.getByRole("textbox",{name:"Email address"});
    let password_input_field = page.getByRole('textbox',{name:"Password"});
    await username_input_field.fill("abc@yopmail.com");
    await password_input_field.fill("qwerty");
     await page.pause();
     let loginbutton = page.getByRole('button', { name: 'Sign in', exact: true });
     await loginbutton.click();

     let error_message_text =page.getByText('Your email, password, IP');


    // await expect(page.locator('.message')).toContainText('Successful');



});