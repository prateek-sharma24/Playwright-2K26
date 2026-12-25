import {test,expect} from '@playwright/test';
test('Verify DropDowns', async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/tables/select-boxes");
    //Single-searchable
    await page.locator('#rs-single').click();
    await page.getByRole('option', {name: 'Cypress', exact: true}).click();
    await expect(page.locator('#rs-single')).toContainText('Cypress');
    //Multi- chips with remove
    await page.locator('#rs-multi').click();
    await page.getByText("Pytest", {exact:true}).click();
    await page.getByText("JUnit",{exact:true}).click();
    await page.keyboard.press("Escape");

    await expect(page.locator('#rs-multi')).toContainText('Pytest');
    await expect(page.locator('#rs-multi')).toContainText('JUnit');

    await page.locator('#rs-async').click();
    await page.getByTestId("rs-async-input").fill("del");
    await page.getByRole('option',{name:"Delhi", exact:true}).click();

    await expect(page.locator('#rs-async')).toContainText('Delhi');
});
