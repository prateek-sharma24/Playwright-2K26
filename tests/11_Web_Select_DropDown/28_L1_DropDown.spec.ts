import{test,expect} from '@playwright/test';
test("Verify the level 1 drop downs", async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/tables/dropdowns");
    await page.getByTestId('lang-trigger').click();
    await page.getByRole('option', {name:"JavaScript", exact:true}).click();
    await page.getByTestId('experience-trigger').click();
    await page.getByText("Mid-level (4-6 years)",{exact : true}).click();
    await expect(page.getByTestId('lang-trigger')).toContainText('JavaScript');
    await expect(page.getByTestId('experience-trigger')).toContainText('Mid-level (4-6 years)');
});
