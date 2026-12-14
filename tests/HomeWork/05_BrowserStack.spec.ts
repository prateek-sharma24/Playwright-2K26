import{test,expect} from '@playwright/test';
test("Vaidate the login process",async({page})=>{
    await page.goto("https://bstackdemo.com/signin")
    await page.getByText("Select Username").click();
    await page.getByText("demouser",{exact:true}).click();
    await page.getByText("Select Password").click();
    await page.getByText("testingisfun99",{exact:true}).click();
    await page.getByRole('button',{name:'Log In'}).click();
    await page.waitForTimeout(1000);
    await page.locator('[id="1"]').getByText('Add to cart').click();
    await page.waitForTimeout(1000);
    await page.getByText('Checkout', { exact: true }).click();
    await page.waitForTimeout(1000);
    await page.getByText('First Name').fill("Prateek");
    await page.getByText('Last Name').fill("Sharma");
    await page.getByLabel('Address', { exact: true }).fill('Address');
    await page.getByText('State/Province').fill("State");
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.waitForTimeout(1000);
    await expect(page.getByRole('heading', { name: 'iPhone 12' })).toBeVisible();








});