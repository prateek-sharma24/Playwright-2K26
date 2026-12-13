import test, { Page, expect } from "@playwright/test";
test('test', async({page})=>{
await page.goto("https://katalon-demo-cura.herokuapp.com/");
// Step 1: Click the make appointment link in order to redirect to the login page
await page.getByRole('link', { name: 'Make Appointment' }).click();
//Step-2: Enter the creds on the login page, i.e email and password
await page.getByLabel('Username').fill("John Doe");
await page.getByLabel('Password').fill("ThisIsNotAPassword");
//Step-3:Click on login button in order to redirect on the next page
await page.getByRole('button', { name: 'Login' }).click();
// Step-4:Verify that user has redirected to the Make appointment page
await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
});
