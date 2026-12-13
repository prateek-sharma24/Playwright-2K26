import {test,expect} from '@playwright/test';

test("Verify the error message in the wingify free trial", async({page})=>{
    await page.goto("https://wingify.com/free-trial/");
    referer : "https://google.com";
    waitUntil : 'load'
    let business_email = page.locator("//input[@id='free-trial-step1-email']");
    await business_email.fill("abcd");
     await page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox").click();
    await page.locator("[data-qa='free-trial-step1-gdpr-consent-checkboxgdpr-consent-checkbox']").click();
    await page.locator("//button[@data-qa='page-su-submit']").first().click();
    let errorMessage_xpath_contains =page.locator("//div[contains(@class,'invalid-reason')]").first();
    let errorMessage_xpath_text =page.locator("//div[text()='The email address you entered is incorrect.']");
    let error_message_text = await errorMessage_xpath_contains.textContent();
    console.log(error_message_text);
    expect(error_message_text).toContain("The email address you entered ");
    //await page.pause();



});