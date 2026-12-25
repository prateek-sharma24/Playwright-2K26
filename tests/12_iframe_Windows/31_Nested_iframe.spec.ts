import{test,expect,Locator,FrameLocator} from '@playwright/test';
test("Verify the nested iframes",async({page})=>{
    await page.goto("https://selectorshub.com/iframe-scenario/");
    const frame1: FrameLocator = page.locator('#pact1').first().contentFrame();
    let frame2:FrameLocator = frame1.frameLocator("#pact2");
    let frame3:FrameLocator =frame2.frameLocator("#pact3");

    await frame1.locator('#inp_val').fill('nidhi');
    await frame2.locator('#jex').fill('wife');
    await frame3.locator('#glaf').fill('Switzerland');
    const headerText = await frame1.locator('h3').innerText();
    console.log(headerText);
    await page.waitForTimeout(5000);
});
