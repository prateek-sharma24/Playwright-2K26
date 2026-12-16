import {test,expect} from '@playwright/test';

test("Verify the webtable Example 1", async ({page})=>{

    await page.goto("https://awesomeqa.com/webtable.html");

    const firstPart = "//table[@id='customers']/tbody/tr[";
    const secondPart="]/td[";
    const thirdPart="]";

    const row= await page.locator("//table[@id='customers']/tbody/tr").count();
    const col =await page.locator("//table[@id='customers']/tbody/tr[2]/td").count();

    for(let i=2;i<=row;i++)
    {
        for(let j=1;j<=col;j++)
        {
            const dynamicPath =`${firstPart}${i}${secondPart}${j}${thirdPart}`;
            const data = await page.locator(dynamicPath).innerText();
            if(data.includes('Helen Bennett')){
                const countryPath = `${dynamicPath}/following-sibling::td`;
                const countryText = await page.locator(countryPath).innerText();
                console.log('-----');
                console.log(`Helen Bennett is In -${countryText}`);

            }
        }

    }
});