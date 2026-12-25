import{test,expect,FrameLocator,Locator} from '@playwright/test';
test("Verify the iframes", async({page})=>{
await page.goto("https://app.thetestingacademy.com/playwright/frames/");

let vehicleFrame : FrameLocator = await page.frameLocator('#frame-one');
await vehicleFrame.locator("#RESULT_TextField-1").fill("Honda Elevate");
await vehicleFrame.locator('#RESULT_TextField-2').fill("Prateek Sharma");
await vehicleFrame.locator('#RESULT_TextField-3').fill("CH-03-M-2478");
await vehicleFrame.locator('#RESULT_RadioButton-1').selectOption("SUV");
await vehicleFrame.locator('#RESULT_TextField-4').fill("2025");
await vehicleFrame.locator('#RESULT_TextArea-1').fill("Helloooooooo");
await vehicleFrame.getByText('Submit Registration',{exact:true}).click();
let output =await vehicleFrame.locator('#vehicle-output').innerText();
console.log(output);
//await page.pause();

});
