import {test, expect} from '@playwright/test'

test ('Verify the Testing Academy works', async ({page})=>{

    await page.goto("https://sdet.live");
});