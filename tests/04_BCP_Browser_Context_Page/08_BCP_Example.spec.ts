import { chromium,Browser,BrowserContext,Page } from "@playwright/test";

async function run()
{
    //Level 1-launch browser- heaviest operation , do it once
    let browser:Browser = await chromium.launch({headless:false});
    console.log("Browser launched",browser);

    //Level 2- Create context- fresh session,isolated cookies
    let context1:BrowserContext =  await browser.newContext();
    console.log("Context created", context1);
    
    //level 3: Open page - a tab inside the context
    let page: Page = await context1.newPage();
    console.log("Page created:");

    //Cleanup- reverse order
    await page.close();
    await context1.close();
    await browser.close();

}