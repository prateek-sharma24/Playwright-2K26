// Task 1- https://app.wingify.com, enter username,password, click submit.
// Capture the error message and verify.

import{test, expect} from '@playwright/test';
test('Verify the error message in the wingify',async({page})=>{
await page.goto("https://app.vwo.com/#/login");

//CSS Selector -> id->#value
let userInput=page.locator("#login-username");
await userInput.fill("prateek@yopmail.com");

let passwordInput = page.locator("#login-password");
await passwordInput.fill("loly123");

let signIn = page.locator("#js-login-btn");
await signIn.click();

await page.waitForTimeout(3000);

let errorMessage =page.locator("#js-notification-box-msg");
let text = await errorMessage.innerText();
console.log(text);

// await page.pause();

});

