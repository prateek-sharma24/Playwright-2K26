import { test, expect, Locator } from '@playwright/test';

test('Basic verify how to handle multiple elements ', async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    const link=  page.locator("a.list-group-item");
    const fg =link.filter({hasText:"Forgotten Password"});
    fg.click();
    console.log(fg.getAttribute("href"));

    const OrderHistory = link.filter({hasText:'Order History'});

});