import {test, expect} from '@playwright/test';

test.describe('Login Scenario of TTA cart',()=>{

test('valid credentials', async({page})=>{
    await page.goto("https://app.the testingacademy.com/playwright/");
});

test('invalid password', async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/");
});

test.fixme('1checkout with PayPal', async({page})=>{
    //never executes
});

test.skip('checkout with Paypal', async({page})=>{
    //never executes
});

});