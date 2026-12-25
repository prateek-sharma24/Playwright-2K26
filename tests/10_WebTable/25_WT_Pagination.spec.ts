import{test, expect} from '@playwright/test';
test("Verify the pagination in webtable", async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");
    let name:string = 'Luca Greco';
    let row;
    while(true){

        const nextButton = page.getByTestId('next-page');
        row =page.locator('#employees-tbody tr').filter({hasText:name});
        if(await row.count()){
            break;
        }

        if(await nextButton.isDisabled()){
            throw new Error("Page not found");

        }
        await nextButton.click();
    }
    const email =await row.locator('td[data-col="email"]').innerText();
    const country =await row.locator('td[data-col="country"]').innerText();
    expect(email).toBe('luca@tta.dev');
    expect(country).toBe('Italy');
});
